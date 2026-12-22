# Sports Shop frontend

Next.js App Router storefront for the Sports Shop API.

## Development

```powershell
npm install
npm run dev
```

By default, the frontend calls `http://localhost:5000/api`. Set `NEXT_PUBLIC_API_URL` in `.env.local` to use another API base URL, then run `npm run lint`, `npx tsc --noEmit`, and `npm run build` to validate changes.

The cart and signed-in session are restored client-side after hydration to keep server-rendered markup consistent.
