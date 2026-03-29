# Ecommerce App

This project is a small ecommerce storefront built with React, TypeScript, Vite, Zustand, and CSS Modules. It displays a catalog of products, supports search, shows product details, and lets users manage a shopping cart.

The app uses a mock backend powered by json-server. Product data is stored in `db.json` and served locally during development.

## What the application does

- Shows a grid of all available products
- Lets users search products by title or category
- Opens a product details view with price, stock, rating, and specifications
- Lets users add products to the cart from the list view or the details view
- Lets users update quantities and remove items from the cart
- Shows a running cart count in the header and a cart summary screen

## How the app works

The application is a single-page app without route-based navigation. Instead of React Router, it stores the current screen in Zustand.

- `home` shows the full product catalog
- `product` shows the selected product details
- `cart` shows the shopping cart

Global state is managed in `src/store/useStore.ts` and contains:

- fetched product data
- loading and error state
- current screen and selected product id
- search query
- cart items and cart actions

When the app starts, the product screens fetch data from `http://localhost:3001/products`. That endpoint is provided by `json-server --watch db.json --port 3001`.

## Tech stack

- React 19
- TypeScript
- Vite
- Zustand
- CSS Modules
- json-server
- lucide-react

## Project structure

```text
src/
	components/     Reusable UI pieces like header, product cards, and cart rows
	containers/     Main screens such as all products, search results, cart, and product details
	store/          Zustand global store
	types/          Shared TypeScript types
	assets/         Static assets
```

## Getting started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Start the mock API server

```bash
pnpm server
```

This starts json-server on `http://localhost:3001`.

### 3. Start the frontend

In a second terminal:

```bash
pnpm dev
```

Vite will start the frontend dev server and print the local URL, usually `http://localhost:5173`.

### 4. Open the app

Visit the local Vite URL in your browser. The app will fetch products from the mock API server.

## Available scripts

```bash
pnpm dev      # start Vite dev server
pnpm server   # start json-server using db.json on port 3001
pnpm build    # type-check and build for production
pnpm preview  # preview the production build
pnpm lint     # run ESLint
```

## Notes

- The cart is stored only in client memory, so refreshing the page resets it.
- Navigation is state-driven, not URL-driven.
- The `+ Add product` button in the header is currently a placeholder and does not perform any action.
