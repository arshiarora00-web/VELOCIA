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
# VELOCIA — Automotive Showcase Platform

A modern web-based platform for exploring cars, discovering vehicle details, and managing customer enquiries through an administrative dashboard.

## Overview

VELOCIA provides an intuitive interface for users to explore vehicles, search according to their preferences, and submit test-drive enquiries. It also features an admin dashboard for managing vehicle listings, users, reviews, and customer enquiries.

## Features

- **Car Discovery:** Browse and explore available vehicles.
- **Smart Search:** Search by make, body type, budget, and model.
- **Recently Viewed Cars:** Revisit previously explored vehicles.
- **Test Drive Booking:** Submit test-drive requests and enquiries.
- **Admin Dashboard:** Manage vehicle listings and platform activity.
- **User Management:** View registered users.
- **Review Management:** Manage customer reviews and feedback.
- **Enquiry Management:** Review customer enquiries and contact details.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Git and GitHub

## Project Structure

```text
VELOCIA/
├── car showcase new/
├── .vscode/
└── README.md
```

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/arshiarora00-web/VELOCIA.git
   ```

2. Open the project folder in Visual Studio Code.
3. Open the `index.html` file in your browser, or run it using the Live Server extension.

## Future Improvements

- Advanced vehicle comparison.
- Database integration for persistent data storage.
- Enhanced authentication and access control.
- Improved responsiveness and accessibility.

## Purpose

This project demonstrates practical web development skills through an automotive showcase interface and administrative management features.

---

**VELOCIA — Discover. Compare. Drive.**
