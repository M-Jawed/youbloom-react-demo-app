# Youbloom React Demo App

A responsive user directory web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui** for the Youbloom React Developer Intern technical assessment.

> Note: Next.js and TypeScript were chosen over plain React + JavaScript for stronger type safety, modular App Router structure, and built-in performance optimizations while demonstrating React Hooks, Context API, `localStorage` persistence, and Jest unit testing.

## Features

- **Sign In (`/sign-in`):** Phone number validation (required, starts with `+254`, 9 digits after country code) with mock authentication accepting `+254712345678`, inline error messages, persistent `localStorage` session via React Context (`AuthProvider`), and redirect to the Main Page on success.
- **Main Page (`/`):** Fetches users from `https://jsonplaceholder.typicode.com/users`, renders responsive user cards with dynamic real-time search filtering by name or username, Suspense loading skeletons, and error handling.
- **User Detail Page (`/user/[username]`):** Displays full profile, contact links, address/geo coordinates, and company overview, with loading skeletons, not-found/error handling, and a **Back to Users** button.
- **About Page (`/about`) & Theme Toggle:** Project overview and light/dark/system theme switcher (`next-themes`).

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Run unit tests:**

   ```bash
   npm test
   ```

4. **Run linter and typecheck:**

   ```bash
   npm run lint
   npx tsc --noEmit
   ```

## Demo Credentials

- **Phone Number:** `+254712345678`
