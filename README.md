# VELOCIA React project

## Run
1. Install Node.js (LTS).
2. Open this folder in VS Code / IntelliJ.
3. Run `npm install`.
4. Run `npm run dev`.

## Folder structure
- `public/`: kept as Vite's standard static-assets folder. Put static images/icons here if needed.
- `src/pages/`: React page components.
- `src/styles/`: global and page-specific CSS (one copy only).
- `src/legacy-js/`: custom JavaScript used by the existing pages (one copy only).
- `src/data/cars-source.js`: car-card data markup exported as a JavaScript string for the Search Cars filter.
- `index.html`, `package.json`, `vite.config.js`: standard Vite project files at the root.

All custom CSS, JavaScript, HTML data and React components are inside `src/`. The standard `public/` folder is intentionally retained.
