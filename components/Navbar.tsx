'use client'

import { createClient } from '@/lib/supabase/client'
import { LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function Navbar({ user }: { user: any }) {
    const router = useRouter()
    const supabase = createClient()

    const handleSignOut = async () => {
        await supabase.auth.signOut()
        router.refresh()
    }

    return (
        <nav className="border-b bg-white shadow-sm" suppressHydrationWarning>
            <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" suppressHydrationWarning>
                <div className="flex items-center gap-2" suppressHydrationWarning>
                    <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">B</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-gray-900">
                        Smart Bookmarks
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden sm:block text-sm text-gray-600">
                        {user?.email}
                    </div>
                    <button
                        onClick={handleSignOut}
                        className="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                        title="Sign out"
                    >
                        <LogOut className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </nav>
    )
}
