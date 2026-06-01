# Pizzarte Menu — Static React App

A simple, static single-page React app that displays the pizza menu of
**Pizzarte Pazari i Ri** (Tirana), with types, ingredients, and prices.
Built with **Vite + React**.

Menu data was sourced from the restaurant's Wolt page and lives in
`src/menuData.js`. Prices are in **ALL (Albanian Lek)**.

## Features

- Clean, light, minimal design.
- Pizzas grouped by category (Verace, Vegetarian, White, Cured Meats).
- Each item shows the name, original Albanian ingredients, an English
  translation, and the price.
- Spicy items are marked with 🌶️.
- Sticky category navigation that scrolls to each section.
- Minor interactive effect: **hovering over a pizza highlights its price**
  (the name turns red and the price gets a colored badge).

## Requirements

- [Node.js](https://nodejs.org/) version 18 or newer
- npm (comes with Node)

## Setup & run locally

From the project folder:

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Vite will print a local URL (typically http://localhost:5173).
Open it in your browser.

## Build for production

```bash
# Create an optimized static build in the dist/ folder
npm run build

# Preview the production build locally
npm run preview
```

The contents of `dist/` are fully static and can be hosted on any static
host (Netlify, Vercel, GitHub Pages, an S3 bucket, etc.).

## Project structure

```
pizzarte-menu/
├── index.html          # HTML entry point
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
└── src/
    ├── main.jsx        # React entry point
    ├── App.jsx         # Main component (layout + hover logic)
    ├── App.css         # Styling (light theme)
    └── menuData.js     # Menu: categories, items, ingredients, prices
```

## Editing the menu

Open `src/menuData.js` and edit the `categories` array. Each item looks like:

```js
{
  name: "Margherita",
  spicy: false,
  price: 750,
  ingredients: "Salcë, mozzarella, borzilok dhe vaj ekstra i virgjër",
  ingredientsEn: "Sauce, mozzarella, basil and extra virgin olive oil",
}
```

---

*Demo project. Not affiliated with Pizzarte or Wolt. Prices subject to change.*
