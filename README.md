# Velvet & Vow

Luxury lingerie storefront for bras, panties, and matching sets. Every product is photographed on a model.

## Pages

- `/` — editorial home
- `/shop`, `/shop/bras`, `/shop/panties`, `/shop/sets` — catalog with filters
- `/product/[slug]` — product detail
- `/size-guide` — fit guide
- `/checkout` — reservation or Stripe Checkout
- `/order/[id]` — confirmation
- `/admin` — catalog, orders, and subscriber counts

## Local development

```bash
npm install
npm run dev
```

Orders and newsletter signups are stored in Postgres when `DATABASE_URL` is set. Locally, the app uses PGlite in `.pglite/`.

## Payments

Set `STRIPE_SECRET_KEY` to create Stripe Checkout sessions. Without that key, checkout saves a pre-order reservation with status `pending_payment`.
