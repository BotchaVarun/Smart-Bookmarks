'use client'

import { createClient } from '@/lib/supabase/client'
import { LogIn } from 'lucide-react'
import { useState } from 'react'

export default function LoginPage() {
    const [loading, setLoading] = useState(false)
    const supabase = createClient()

    const handleLogin = async () => {
        setLoading(true)
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            })
            if (error) throw error
        } catch (error) {
            console.error('Error logging in:', error)
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4" suppressHydrationWarning>
            <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-10 shadow-lg" suppressHydrationWarning>
                <div className="text-center">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                        Welcome Back
                    </h1>
                    <p className="mt-2 text-sm text-gray-600">
                        Sign in to access your smart bookmarks
                    </p>
                </div>

                <button
                    onClick={handleLogin}
                    disabled={loading}
                    className="group relative flex w-full justify-center rounded-lg border border-transparent bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-blue-400 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
                >
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                        <LogIn className="h-5 w-5 text-blue-300 group-hover:text-blue-100" aria-hidden="true" />
                    </span>
                    {loading ? 'Connecting...' : 'Sign in with Google'}
                </button>
            </div>
        </div>
    )
}
