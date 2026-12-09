This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Lab Answers

1. We `await params` in Next.js 16 because dynamic route parameters are now provided as a Promise. Awaiting it gives the page the actual `slug` value before we use it.

2. `loading.tsx` appears while a route segment is loading or streaming, so the visitor can see an immediate fallback. `error.tsx` appears when the segment throws an error that has not been handled another way.
3. `error.tsx` starts with `"use client"` because it handles interactive behavior with React state and event handlers, and Next.js also needs it to run the `retry` button on the client.

## Assignment 5

1. `"use client"` is in `app/projects/[slug]/favorite-button.tsx` because the button uses state and click events.
2. The project page does not need `"use client"` because it is a Server Component that loads project data.
3. Removing `"use client"` caused an error saying `useState` cannot be used in a Server Component.
4. Refreshing resets the button to "Add to favorites" because React state is lost and resets to `false`.

## Performance Task 2

1. The project search, favorite button, and like button files are Client Components because they use state and respond to typing or clicks. The projects error file is also a Client Component so it can provide a retry button.

2. The projects page stays a Server Component because it reads the project list and displays the page. The search behavior is handled by a separate Client Component.

3. The server page imports the projects and passes them to the search component. The search box uses that list to show matching projects.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
