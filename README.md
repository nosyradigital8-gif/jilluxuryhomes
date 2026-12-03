# JIL Luxury Homes

A mobile-first Next.js website for JIL Luxury Homes, a luxury short-stay and serviced-apartment business in Oyarifa, Accra, Ghana.

## Run locally

```bash
npm install
npm run dev
```

## Content and asset notes

- The supplied logo pack was extracted into `public/logo/`. The clean SVG light variant is used in the header, the dark variant in the footer, and the modern standard PNG is retained as the primary raster reference.
- The four listed homes and host facts follow the supplied brief. Prices and availability are shown only where supplied; the 3-bedroom Oyarifa home intentionally says “Enquire for rate”.
- Testimonial cards and admin enquiries are explicitly marked as sample content and must be replaced with owner-approved text.
- Unsplash images are temporary visual assets; replace them with licensed JIL property photography before launch.
- Set `NEXT_PUBLIC_SITE_URL` in Vercel to the final public domain so canonical and social preview URLs are exact.

## Demo admin flow

- Open `/admin/login` to preview the protected host dashboard.
- Demo email: `demo@jilluxuryhomes.com`
- Demo password: `demo123`
- The dashboard includes mobile-friendly tabs for Overview, Homes, Enquiries and Bookings, plus demo add/edit/delete actions and search filters.
- Authentication is a browser-only demo using `localStorage` (`jil-demo-auth`). CRUD changes live only in React state for the current browser session and are not persisted to a database.
- Before launch, replace the demo login and state handlers with real authentication, authorization, a database, enquiry delivery and booking availability logic.

## Logo pack v2

The attached `jil-logo-pack(1).zip` is installed in `public/logo/`. The transparent `jil-logo-modern-standard.png` is the only active logo used across the header, footer, login screen, favicon and social preview artwork. Other supplied logo files remain archived in `public/logo/` but are not referenced by the application. The archive README is retained alongside the assets as the source usage guidance.
