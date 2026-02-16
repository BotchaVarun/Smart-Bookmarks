'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

import { Suspense } from 'react'

function ErrorContent() {
    const searchParams = useSearchParams()
    const error = searchParams.get('error')
    const errorCode = searchParams.get('error_code')
    const errorDescription = searchParams.get('error_description')

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-10 shadow-lg text-center">
                <h1 className="text-2xl font-bold text-red-600">Authentication Error</h1>
                <div className="text-left bg-gray-100 p-4 rounded text-sm font-mono overflow-auto">
                    <p><strong>Error:</strong> {error}</p>
                    <p><strong>Code:</strong> {errorCode}</p>
                    <p><strong>Description:</strong> {errorDescription}</p>
                </div>
                <p className="text-gray-600">
                    There was a problem logging you in. Please check your Supabase and Google Cloud configuration.
                </p>
                <Link
                    href="/login"
                    className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Back to Login
                </Link>
            </div>
        </div>
    )
}

export default function AuthErrorPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ErrorContent />
        </Suspense>
    )
}
