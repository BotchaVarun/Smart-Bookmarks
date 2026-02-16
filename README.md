# Smart Bookmarks App

A production-ready bookmark manager built with **Next.js 16 (App Router)**, **Supabase**, and **Tailwind CSS**.

## 🚀 Features

-   **Authentication**: Secure Google OAuth login via Supabase Auth.
-   **Realtime**: Bookmarks update instantly across devices and tabs using Supabase Realtime.
-   **Security**: Row Level Security (RLS) ensures users only see their own data.
-   **Modern UI**: Clean, responsive interface styled with Tailwind CSS v4.
-   **Performance**: Server-side rendering and optimistic updates.

## 🛠 Tech Stack

-   **Framework**: Next.js 16 (App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS
-   **Backend**: Supabase (Postgres, Auth, Realtime)
-   **Icons**: Lucide React

---

## ⚙️ Setup Instructions

### 1. Prerequisites

-   Node.js installed (v18+)
-   A [Supabase](https://supabase.com/) account

### 2. Environment Setup

Create a file named `.env.local` in the root directory:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

*   **Tip**: Get these from your Supabase Dashboard > Settings > API.

### 3. Database Setup

1.  Go to the **SQL Editor** in your Supabase Dashboard.
2.  Copy and run the contents of the `sql/schema.sql` file included in this project.
    -   This creates the `bookmarks` table.
    -   It sets up **Row Level Security (RLS)** policies.
    -   It enables **Realtime** for the table.

### 4. Google Authentication Setup (Crucial!)

To enable "Sign in with Google":

1.  **Google Cloud Console**:
    -   Create a new project.
    -   Go to **APIs & Services > OAuth consent screen** and configure it (User Type: External).
    -   Go to **Credentials > Create Credentials > OAuth client ID**.
    -   Application Type: **Web application**.
    -   **Authorized redirect URIs**: Add `https://<YOUR_PROJECT_ID>.supabase.co/auth/v1/callback`.
        -   *Note*: Find this URL in Supabase > Authentication > Providers > Google > Callback URL.
2.  **Supabase Dashboard**:
    -   Go to **Authentication > Providers > Google**.
    -   Paste the **Client ID** and **Client Secret** from Google Cloud.
    -   Enable the provider and click **Save**.
3.  **URL Configuration**:
    -   Go to **Authentication > URL Configuration**.
    -   Add `http://localhost:3000/auth/callback` to **Redirect URLs**.

### 5. Running Locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

---

## 📂 Project Structure

```
├── app/
│   ├── auth/           # Auth callback and error routes
│   ├── dashboard/      # Protected dashboard page
│   ├── login/          # Login page
│   ├── layout.tsx      # Root layout (includes fonts & global styles)
│   └── page.tsx        # Home redirect
├── components/
│   ├── BookmarkForm.tsx # Component to add bookmarks
│   ├── BookmarkList.tsx # Component to list/delete bookmarks (Realtime)
│   └── Navbar.tsx       # Navigation and User menu
├── lib/
│   └── supabase/       # Supabase client configurations (Client & Server)
├── sql/
│   └── schema.sql      # Database initialization script
└── middleware.ts       # Route protection (redirects unauthenticated users)
```

---

## 🔧 Troubleshooting

### Login Issues
-   **Error: "AuthApiError: invalid_grant"**: Usually means your **Client Secret** is wrong (check for extra spaces) or the **Redirect URI** in Google Cloud doesn't match the Supabase Callback URL exactly.
-   **Error: "configuration_not_found"**: You haven't enabled the Google provider in Supabase or haven't entered the Client ID/Secret.

### "Hydration failed" or "attributes... do not match"
-   **Cause**: Browser extensions (like Bitwarden, LastPass, or AdBlockers) injecting code into the HTML body.
-   **Fix**: This is harmless in development. We have added `suppressHydrationWarning` to the code to minimize these warnings.

### Realtime Not Working
-   Ensure you used the `sql/schema.sql` script which includes `alter publication supabase_realtime add table bookmarks;`.
-   Check your browser console for connection errors.

---

## 🛑 Challenges & Solutions (Development Log)

During the development of this application, we encountered and solved several key issues:

1.  **Supabase Connection 404**:
    -   *Issue*: Initial attempts to connect failed with a DNS error.
    -   *Cause*: The Project ID in `.env.local` had a typo (`fyp` instead of `typ`).
    -   *Solution*: Corrected the `NEXT_PUBLIC_SUPABASE_URL` to match the actual project ID found in the Supabase Dashboard.

2.  **Google OAuth "Client ID" Error**:
    -   *Issue*: "Sign in with Google" showed a red error box about missing Client IDs.
    -   *Cause*: Supabase Auth was enabled but not configured with Google Cloud credentials.
    -   *Solution*: Created a Google Cloud project, generated OAuth Client ID/Secret, and added them to Supabase > Authentication > Providers.

3.  **Auth Redirect Loop / Generic Error**:
    -   *Issue*: After logging in with Google, the app redirected to an error page without details.
    -   *Cause*: The `auth/callback` route was not handling upstream error parameters, concealing the actual issue (mismatched Redirect URIs).
    -   *Solution*: Updated `route.ts` to forward error details and created a dedicated `auth-code-error` page to display them.

4.  **Next.js Prerender Build Error**:
    -   *Issue*: `npm run build` failed on the error page.
    -   *Cause*: Using `useSearchParams` in a client component without a Suspense boundary causes static generation to fail.
    -   *Solution*: Wrapped the error page content in a `<Suspense>` boundary.

5.  **Hydration Mismatch Warnings**:
    -   *Issue*: Console was flooded with "Attributes do not match" errors.
    -   *Cause*: The Bitwarden browser extension was injecting `bis_skin_checked` attributes into the HTML.
    -   *Solution*: Added `suppressHydrationWarning` to the `<html>`, `<body>`, and specific component wrappers to silence these benign errors.
