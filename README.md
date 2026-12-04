# Solenne

A preview shop for skin and hair concerns. People can browse by concern, open a product, add it to a cart, and place a sample order. Products, prices, and ingredients are placeholders.

Nothing is charged and nothing is shipped. Ratings on the site are sample figures.

## Run it on your computer

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Change the name, products, or prices

| What | Where |
| --- | --- |
| Shop name, preview bar, free-shipping amount | `lib/site.ts` |
| Products, prices, concerns, descriptions | `lib/catalog.ts` |
| Rupee formatting | `lib/format.ts` |

Set `preview` to `false` in `lib/site.ts` when the real catalogue is in. That removes the top preview bar and allows search engines to index the site.

## Deploy on Vercel and share the link

The GitHub repo is already [Naveen-salugu-github/derma-proj](https://github.com/Naveen-salugu-github/derma-proj). Vercel hosts the site and gives you a link like `https://derma-proj.vercel.app`.

### 1. Put this code on GitHub

From the project folder, after the files are committed:

```bash
git push origin main
```

### 2. Import the repo

1. Go to [vercel.com/new](https://vercel.com/new).
2. Sign in with GitHub and allow Vercel to see this repository.
3. Choose **derma-proj**.
4. Leave the framework as **Next.js**. Vercel detects it.
5. Root directory: the repository root.
6. Build command: `next build` (already filled in).
7. Output directory: leave the default. Do not set one.
8. Environment variables: none are required for this preview.
9. Click **Deploy** and wait until it finishes.

### 3. Share it

Open the deployment and copy the `*.vercel.app` address. That is the link for your client.

Each later push to `main` deploys again.

### Optional: a cleaner public address

After the first deploy, you can set one environment variable so link previews use your real address:

- Name: `NEXT_PUBLIC_SITE_URL`
- Value: `https://your-project.vercel.app` (no slash at the end)

Add it under **Project → Settings → Environment Variables**, then redeploy.

A custom domain is **Project → Settings → Domains**. Vercel shows the DNS records to add.

### Without GitHub (Vercel CLI)

```bash
npx vercel login
npx vercel
npx vercel --prod
```

The production command prints the public link.

## When you want real orders

Checkout currently saves the order in the browser only, so you can show the flow. It does not charge a card or send you the order.

Before launch:

1. Replace the catalogue.
2. Connect a payment provider (Razorpay is the usual choice in India). The checkout screen already has a disabled UPI/card option as the placeholder.
3. Store orders somewhere you can read them (a database or an order email).
4. Set `preview` to `false` in `lib/site.ts`.
5. Add a support email in `lib/site.ts` (`email`). It appears in the footer when it is not empty.

`.env.example` lists the optional site URL and commented payment keys. Do not commit real secret keys.
