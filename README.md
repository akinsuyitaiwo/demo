# Smooth Innovation

A premium, responsive e-commerce demonstration for a Nigerian furniture and home-electronics retailer. Built with Next.js App Router, TypeScript, Tailwind CSS, Zustand, Lucide and Recharts.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Create a production build with `npm run build` and preview it with `npm start`.

## Included flows

- Editorial homepage, product catalog, department and brand browsing
- Search, category/brand/availability filters and sorting
- 32 seeded products, product details, wishlist and persistent cart
- Nigeria-aware checkout with all 36 states plus FCT
- Door delivery limited to Lagos, Ogun, FCT and Ibadan LGAs
- Browser-local demo orders, WhatsApp confirmation and order tracking
- Journal, contact, FAQ and draft legal content
- Deterministic demo shopping assistant with WhatsApp handoff
- Demo admin overview, orders, products and delivery configuration
- Sitemap, robots metadata and static product/article generation

## Vercel deployment

Import this directory as a Vercel project and use the standard Next.js preset. The build command is `npm run build`; no environment variables or external database are required.

## Demonstration limitations

Product availability, prices, analytics and delivery charges are illustrative. State is persisted in the current browser with `localStorage`; it is not synchronized across devices. WhatsApp is the order-confirmation handoff and no payment is collected. The admin area is intentionally marked as a demo and has no production authentication or authorization. Legal copy requires business and legal review.

## Production roadmap

Connect a transactional database and product/order API, real identity and role-based access control, managed media storage, verified delivery pricing, inventory synchronization, server-generated unique order references, notifications, analytics and audited Paystack/OPay payment integrations.
