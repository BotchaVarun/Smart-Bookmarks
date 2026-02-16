import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import BookmarkForm from '@/components/BookmarkForm'
import BookmarkList from '@/components/BookmarkList'
import Navbar from '@/components/Navbar'

export default async function DashboardPage() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    const { data: bookmarks } = await supabase
        .from('bookmarks')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

    return (
        <div className="min-h-screen bg-gray-50" suppressHydrationWarning>
            <Navbar user={user} />

            <main className="py-10" suppressHydrationWarning>
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" suppressHydrationWarning>
                    <div className="mb-8" suppressHydrationWarning>
                        <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
                            Dashboard
                        </h1>
                    </div>

                    <BookmarkForm user={user} />
                    <BookmarkList initialBookmarks={bookmarks || []} user={user} />
                </div>
            </main>
        </div>
    )
}
