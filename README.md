This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Lab Answers

1.We await params in Next.js 16 because dynamic route parameters are provided as a Promise. Awaiting them lets the page get the actual slug value before using it.

2.The loading page appears while a route segment is loading or streaming, giving users an immediate fallback. The error page appears when a segment throws an error that has not been handled elsewhere.

3.The error page has "use client" because error boundaries need to run on the client and use the retry button's client-side behavior.

## Client and Server Component Answers

1.The "use client" directive is in app/projects/[slug]/favorite-button.tsx because the button uses React state and an onClick event handler that need to run in the browser.

2.The project page in app/projects/[slug]/page.tsx does not need "use client" because it is a Server Component that awaits route params and loads project data. It can contain the favorite button as a separate interactive Client Component.

3.When I removed "use client", the app showed an error saying that useState cannot be used in a Server Component and that the favorite button needs to be a Client Component.

4.If I refresh the page, the button goes back to "Add to favorites" because its isFavorite state is stored in React memory only. Refreshing remounts the component and resets that state to false.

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
