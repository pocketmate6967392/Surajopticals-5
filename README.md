# SURAJ OPTICALS website

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser, or use a local static server (recommended):
   - In the project folder run `python -m http.server 8000`
   - Visit `http://localhost:8000`

## Publish online
Upload the complete `Suraj-Opticals` folder to any static host (GitHub Pages, Netlify, Vercel static hosting, or your hosting provider). Keep `index.html`, `style.css`, `script.js`, and `images/` together. Product image links in WhatsApp messages use the deployed page's URL.

## Edit products and prices
Open `script.js` and edit the `products` array. Set `price` to a number (INR) once the owner confirms it. Leave `price: null` to show "Ask for Price". The cart and order message automatically calculate totals only when all selected products have configured prices.

## 360° viewer note
The included viewer is intentionally labelled as an **interactive demo**. It simulates perspective rotation of a single illustration; it is not a genuine all-angle product scan. For real 360° viewing, add 24–36 genuine product photos per frame or GLB/GLTF models and replace the demo viewer implementation.

## WhatsApp ordering
Orders open `https://wa.me/919517340961` with a pre-filled message. The customer must review and press Send in WhatsApp. The normal wa.me link cannot silently send messages or attach image files. Product image URLs are included as clickable links once the site is hosted. Automatic image attachments require a backend and an approved WhatsApp Business Platform/API integration.

## Before launch
- Replace the six illustrative SVG product visuals with approved product photography.
- Confirm product prices, stock, delivery coverage, returns, and business contact details.
- Test the WhatsApp flow on Android and iPhone after hosting.
- Add a privacy policy and terms/returns information appropriate to the business.
