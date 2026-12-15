# Himalayan Parts Co. — frontend-only catalogue

A responsive React website for browsing heavy equipment and commercial vehicle spare-parts examples in Nepal. It uses Vite, JavaScript, Tailwind CSS, React Router DOM and Lucide icons. All catalogue data is local in `src/data/`.

## Run locally

```powershell
npm.cmd install
npm.cmd run dev
```

Vite prints the local address, normally `http://localhost:5173`.

Create a production bundle with `npm.cmd run build`; preview it locally with `npm.cmd run preview`.

## Update the company details

Edit `src/data/company.js` to change the company name, phone, email, address and WhatsApp number. The logo wordmark and industrial colors can be changed in `src/components/SiteChrome.jsx` and the CSS variables at the top of `src/styles.css`.

## Update the catalogue

- `src/data/equipment.js` — equipment types, brand lists, categories and category part-name checklists.
- `src/data/brands.js` — per-equipment brand cards and optional origin references.
- `src/data/categories.js` — category lookup by equipment.
- `src/data/products.js` — local sample products generated from the category checklists.

The equipment → brand → category → part route is generated from these local records. Product numbers, prices, model compatibility and stock are intentionally blank/unverified in starter data. Add supplier-confirmed values in `products.js` before presenting them as verified.

## Enquiries

The quote list is stored in the visitor’s browser so it survives a refresh. The quote form prepares a WhatsApp message using the configured number in `src/data/company.js`. No enquiry is sent or stored until the visitor continues to WhatsApp and presses Send. Photos selected in the form are not uploaded; the visitor is prompted to attach them again in WhatsApp. The general contact form prepares a `mailto:` draft. This project has no backend, database, admin dashboard, authentication or payment flow.

## Catalogue data note

The supplied brief included brand references and an engine-parts checklist but no separate Nepal spare-parts catalogue file. The local starter items are examples derived from the brief; they do not assert dealer authorization, availability, OEM numbers or compatibility with a specific machine model. Similar-looking filters, bearings and seals are not assumed interchangeable.

## Part photos

The catalogue includes locally bundled real, open-licensed representative photographs for its sample parts. A part-specific photo is reused across brand listings of the same sample type where appropriate. These photos do not establish exact part identity, OEM status or machine fitment. See [IMAGE-CREDITS.md](public/assets/parts/IMAGE-CREDITS.md) for source and license details. Replace representative photos with supplier-confirmed product photos before publishing a live inventory.
