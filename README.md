# TECHSPACE

TECHSPACE is a static, responsive technology catalog and personal device library built with HTML, CSS, vanilla JavaScript modules and LocalStorage.

## Run locally

Open this folder in VS Code and start **Live Server** from `index.html`. The site uses ES modules, so open it through a local web server instead of `file://`.

There is no build step, backend, database, account system, external API or package dependency.

## Pages

- `index.html` — introduction, categories, featured, trending and recently added devices
- `explore.html` — searchable catalog with category, brand, year, price and sort controls
- `device.html?id=...` — shared device details page for every catalog item
- `compare.html` — compare two to four devices using their catalog specifications
- `collection.html` — saved devices, favorites, wishlist and personal notes

Device and category information lives in `js/data.js`. Browser state is managed in `js/storage.js`; it stores device IDs, notes, the selected theme and the selected language rather than copying catalog records. The interface is available in English and Ukrainian. Sample prices are illustrative demo prices, not live market prices. Product illustrations are local SVG files with a shared fallback.
