'use client'

import { createClient } from '@/lib/supabase/client'
import { ExternalLink, Trash2, Calendar } from 'lucide-react'
import { useEffect, useState } from 'react'

type Bookmark = {
    id: string
    title: string
    url: string
    created_at: string
    user_id: string
}

export default function BookmarkList({ initialBookmarks, user }: { initialBookmarks: Bookmark[], user: any }) {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks)
    const supabase = createClient()

    useEffect(() => {
        // Set up realtime subscription
        const channel = supabase
            .channel('realtime bookmarks')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'bookmarks',
                    filter: `user_id=eq.${user.id}`,
                },
                (payload) => {
                    if (payload.eventType === 'INSERT') {
                        setBookmarks((prev) => [payload.new as Bookmark, ...prev])
                    } else if (payload.eventType === 'DELETE') {
                        setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id))
                    }
                }
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [supabase, user.id])

    // Sync initialBookmarks if they change (optional, usually for revalidation)
    useEffect(() => {
        setBookmarks(initialBookmarks)
    }, [initialBookmarks])

    const handleDelete = async (id: string) => {
        try {
            const { error } = await supabase.from('bookmarks').delete().eq('id', id)
            if (error) throw error
        } catch (error) {
            console.error('Error deleting bookmark:', error)
            alert('Failed to delete bookmark')
        }
    }

    if (bookmarks.length === 0) {
        return (
            <div className="text-center py-12 rounded-xl bg-gray-50 border border-dashed border-gray-300">
                <p className="text-gray-500">No bookmarks yet. Add one above!</p>
            </div>
        )
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bookmarks.map((bookmark) => (
                <div
                    key={bookmark.id}
                    className="group relative flex flex-col justify-between rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 transition-all hover:shadow-md hover:ring-gray-900/10"
                >
                    <div>
                        <div className="flex items-start justify-between">
                            <h3 className="text-base font-semibold leading-6 text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1" title={bookmark.title}>
                                <a href={bookmark.url} target="_blank" rel="noopener noreferrer" className="focus:outline-none">
                                    <span className="absolute inset-0" aria-hidden="true" />
                                    {bookmark.title}
                                </a>
                            </h3>
                            <div className="ml-2 flex flex-shrink-0">
                                <a href={bookmark.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-500 relative z-10 p-1">
                                    <ExternalLink className="h-4 w-4" />
                                </a>
                            </div>
                        </div>
                        <p className="mt-1 text-sm leading-5 text-gray-500 line-clamp-1 break-all">
                            {bookmark.url}
                        </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t pt-4">
                        <div className="flex items-center text-xs text-gray-400">
                            <Calendar className="mr-1.5 h-3.5 w-3.5" />
                            {new Date(bookmark.created_at).toLocaleDateString()}
                        </div>
                        <button
                            onClick={() => handleDelete(bookmark.id)}
                            className="relative z-10 rounded-full p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                            title="Delete bookmark"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}
