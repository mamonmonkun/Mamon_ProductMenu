# Product Management App

A React + Vite app for CCDI's Pre-Final Exam, built on top of the original
"Mamon Sari Sari Store" menu project.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Requirement checklist

- **Display Product List** — `src/data/products.js` holds 10 default products
  with image, name, price, quantity, and computed subtotal shown on each
  card (`card_menu.jsx`). Category filter buttons live in `Home.jsx` /
  `App.jsx`. Cards link to a dedicated detail page per product
  (`src/pages/ProductDetail.jsx`, route `/product/:id`). Add-to-cart with
  +/- quantity controls uses conditional rendering (buttons disable at 0).
- **Add New Product** — `src/pages/AddProduct.jsx` (route `/add-product`),
  reachable from the "+ Add New Product" button in the header. Validates
  every field (image, name, category, description, specification, rating,
  price, quantity) before allowing submission.
- **Compute Totals** — Per-product subtotal = price x quantity, shown on
  every card and the detail page. The overall inventory total (sum of all
  subtotals) is shown in the bar above the product grid and updates
  automatically whenever a product is added.
- **Design & Functionality** — Consistent bold-border sketch style, tab
  indentation, and a red "Low Stock" badge/highlight on any product with
  quantity under 5.

## Notes

- Product `quantity` represents stock on hand (used for subtotal / low
  stock). The cart's +/- counter is a separate "how many to buy" value,
  matching the original app's shopping-cart behavior.
- Images added through the form are loaded via `URL.createObjectURL` and
  live only for the current session (no backend/storage is wired up).
