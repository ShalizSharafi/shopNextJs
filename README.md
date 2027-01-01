# Rhode Skin — Full-Stack E-Commerce Store

A **full-stack e-commerce recreation of Rhode Skin**, built to practice and demonstrate modern web development across both the frontend and backend.

The project recreates the core shopping experience of a modern beauty storefront, including a responsive homepage, dynamic category pages, product detail pages, product variants, API-driven data, and a persistent shopping bag.

The frontend is built with **Next.js and React**, while the backend uses **Next.js Route Handlers, Node.js, PostgreSQL, and Drizzle ORM**. Product data, variants, pricing, inventory, categories, and collections are stored in a relational database and exposed through custom API endpoints.

The project also implements **Redux Toolkit** for global shopping bag state, **Redux Persist** for cart persistence, and **TanStack Query** for server-state management and data fetching. Product and bag interactions are supported by responsive UI, loading states, animations, and custom notifications.

This project was built as a learning-focused full-stack application to gain practical experience with **frontend development, backend APIs, relational databases, state management, data validation, monorepo architecture, and modern development tooling**.

## — Demo

**Live Demo:** [https://shop-next-js-three.vercel.app/]

### Preview


![Rhode Skin E-Commerce Preview](./path-to-demo-image.png)

## Tools & Technologies

| Tool / Technology | Purpose |
|---|---|
| **Next.js** | Full-stack React framework for the web application, routing, server-side functionality, and API Route Handlers |
| **React** | Building the application's UI and reusable components |
| **JavaScript (JSX)** | Primary programming language for the web application |
| **Node.js** | JavaScript runtime used for server-side code, API functionality, database scripts, and development tooling |
| **Tailwind CSS** | Utility-first styling and responsive UI development |
| **shadcn/ui** | Reusable UI components and interface foundations |
| **Material UI (MUI)** | Loading skeletons, Snackbar, and Alert components |
| **Motion** | Animations and transitions throughout the interface |
| **Lucide React** | Icons used throughout the application |
| **TanStack Query** | Client-side data fetching, caching, and server-state management |
| **Redux Toolkit** | Global shopping bag/cart state management |
| **Redux Persist** | Persisting shopping bag state in browser local storage |
| **Redux Middleware** | Triggering product add/remove notifications based on Redux actions |
| **Neon PostgreSQL** | Hosted PostgreSQL database |
| **PostgreSQL** | Relational database for products, variants, pricing, inventory, categories, collections, and other application data |
| **Drizzle ORM** | Database schema definition, queries, joins, and database interaction |
| **Drizzle Kit** | Database migration generation and management |
| **Postgres.js** | PostgreSQL client used for database connections and seed scripts |
| **Cloudinary** | Product image storage, optimization, and CDN delivery |
| **Zod** | Runtime validation for API inputs and application data |
| **next-swagger-doc** | OpenAPI documentation generation for API routes |
| **Swagger UI React** | Interactive API documentation and testing interface |
| **dotenv** | Loading environment variables for database and external services |
| **pnpm** | Package manager and workspace dependency management |
| **pnpm Workspaces** | Managing the monorepo and shared packages |
| **Turborepo** | Monorepo task orchestration and build management |
| **ESLint** | JavaScript and React code linting |
| **Prettier** | Code formatting |
| **Husky** | Git hooks for automated development checks |
| **lint-staged** | Running checks only on staged files before commits |
| **GitHub Actions** | Continuous integration for automated linting and builds |
| **GitHub** | Source control and repository hosting |
# — Project Setup

The foundation of the Rhode shop project was created as a **JavaScript monorepo**.

### Tech Stack

- **Next.js** — web application
- **React Native + Expo** — mobile application structure
- **pnpm Workspaces** — monorepo and dependency management
- **Turborepo** — monorepo task orchestration
- **ESLint** — code quality and linting
- **Prettier** — code formatting
- **Husky + lint-staged** — pre-commit code checks
- **GitHub Actions** — CI for automated linting and builds
- **Shared packages** — UI, schemas, database, configuration, and design tokens

### Project Structure

```text
apps/
├── web/
└── mobile/

packages/
├── config/
├── db/
├── schemas/
├── tokens/
└── ui/
```

## — Images & Database

- Created a **Neon PostgreSQL** project with a development branch.
- Designed and implemented the relational database schema with **Drizzle ORM**.
- Created database migrations and applied them to Neon.
- Seeded the database with:
  - 25 products
  - 90 product variants
  - Variant prices
  - Inventory records
  - Product/category relationships
  - Product sets and bundle relationships
  - Award Winners collection
- Created additional tables for future features including:
  - Users
  - Addresses
  - Carts
  - Cart items
  - Orders
  - Order items
  - Subscribers
  - Campaigns
  - Stock alerts
  - Product images
- Uploaded the collected Rhode product assets to **Cloudinary** instead of storing image files inside the repository.
- Added a shared `@rhode-shop/schemas` package with **Zod** installed for application-level data validation. Detailed input schemas will be introduced alongside the features that consume them, such as authentication, checkout, and API validation.

### Database Architecture

The database is organized around several related areas:

**Catalog**
- `products`
- `product_variants`
- `variant_prices`
- `inventory`
- `product_images`
- `categories`
- `product_categories`
- `collections`
- `collection_products`

**Product Sets**
- `bundle_items`

**Users & Orders**
- `users`
- `addresses`
- `carts`
- `cart_items`
- `orders`
- `order_items`

**Marketing**
- `subscribers`
- `campaigns`
- `stock_alerts`

### Tools Used

| Tool | Purpose |
|---|---|
| **Neon** | Hosted PostgreSQL database and development branching |
| **Drizzle ORM** | Database schema definition, migrations, queries, and JavaScript-to-SQL translation |
| **Drizzle Kit** | Generating and applying database migrations |
| **Postgres.js** | PostgreSQL connection used by the database package and seed scripts |
| **Cloudinary** | External product image storage and CDN delivery |
| **Zod** | Application-level data validation |
| **dotenv** | Loading database and Cloudinary environment variables |
| **pnpm** | Managing dependencies across the monorepo |


# API Development

## Overview

Implemented five GET API endpoints using Next.js Route Handlers, Drizzle ORM, and Neon PostgreSQL.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve products with category filtering and sorting. |
| GET | `/api/products/[slug]` | Retrieve a product with variants, prices, and images. |
| GET | `/api/categories` | Retrieve all categories. |
| GET | `/api/collections` | Retrieve collections with associated products. |
| GET | `/api/search?q=` | Search products by name (maximum 5 results). |

## Validation

Integrated **Zod** for backend query parameter validation.

- `productQuerySchema`: validates category and sorting parameters.
- `searchQuerySchema`: validates search queries (1–100 characters).
- Invalid requests return `400` responses with validation errors.

## API Documentation

Integrated **Swagger UI** and **OpenAPI** using:

- `next-swagger-doc`
- `swagger-ui-react`

Documented all five endpoints, including their parameters and response status codes.

Access the interactive API documentation at:

```text
/api-doc
```

## Concepts & Technologies

- Next.js Route Handlers and dynamic routes
- Drizzle ORM and SQL joins
- Filtering, sorting, grouping, and aggregate functions
- Zod validation
- OpenAPI and Swagger UI
- HTTP status codes and JSON responses

## Status

- [x] Five GET endpoints implemented and tested.
- [x] Backend query validation with Zod.
- [x] Swagger documentation for all endpoints.
- [x] Interactive API testing through Swagger UI.

# Homepage

The homepage of a Rhode Skin storefront recreation built with Next.js, React, and Tailwind CSS.

## Features

- **Responsive Header:** Desktop mega menu with category tabs, product previews, and mobile navigation.
- **Hero Section:** Full-screen autoplaying background video with gradient overlay.
- **Featured Sections:** Glazed Faves and Tinted Tidings promotional banners.
- **Product Cards:** Primary and secondary product images with hover transitions.
- **Dynamic Data:** Product and collection data fetched through API routes using TanStack Query.

## Tech Stack

- Next.js & React
- JavaScript (JSX)
- Tailwind CSS
- TanStack Query
- Drizzle ORM
- Neon PostgreSQL
- Cloudinary
- Chadcn/UI

## Media

Product images, promotional banners, and the hero video are hosted on Cloudinary.

# Category Pages

Dynamic product category pages built with Next.js and React Query.

### Features
- Dynamic category routing using category slugs.
- Product fetching through API routes.
- Pagination with 9 products per page.
- Sorting controls.
- Dedicated Award Winners collection.
- Loading and error states.
- Responsive product grid.
## Product Page

A dynamic product detail page inspired by Rhode Skin, built with **Next.js** and **Tailwind CSS**.

### Features
- Dynamic product pages using URL slugs.
- Product image gallery.
- Variant and shade selection.
- Dynamic price updates based on the selected variant.
- Product information and accordion sections.
- Product data fetched through API routes using **TanStack Query**.
- Product variants and pricing managed with **PostgreSQL** and **Drizzle ORM**.

### Tech Stack
Next.js · React · Tailwind CSS · TanStack Query · PostgreSQL · Drizzle ORM

## Product Page

Dynamic product detail pages inspired by Rhode Skin, built with **Next.js**, **React**, and **Tailwind CSS**.

### Features

- **Dynamic Routing:** Product pages generated using URL slugs.
- **Product Image Gallery:** Interactive product image gallery with variant-specific images.
- **Variant Selection:** Interactive size, shade, and scent selection.
- **Dynamic Pricing:** Product prices update based on the selected variant.
- **Product Information:** Dedicated product descriptions and accordion sections.
- **Data Fetching:** Product data retrieved through API routes using **TanStack Query**.
- **Loading States:** Skeleton loading UI while product data is being fetched.
- **Add to Bag:** Add products with their selected variants to the shopping bag.
- **Shopping Bag:** Custom responsive shopping bag drawer displaying selected products and their details.
- **Quantity Management:** Increase or decrease item quantities and remove products from the bag.
- **Dynamic Subtotal:** Shopping bag subtotal updates automatically when items or quantities change.
- **Cart State Management:** **Redux Toolkit** manages shopping bag state across the application.
- **Persistent Cart:** **Redux Persist** stores shopping bag data in local storage, preserving items after page refreshes.
- **Header Cart Indicator:** Displays the current total item quantity and updates automatically.
- **Notifications:** Custom-styled notifications for adding and removing products, managed through Redux middleware.

### State Management

Implemented **Redux Toolkit** to manage shopping bag interactions across different components.

- Created a dedicated cart slice with actions for adding, removing, and updating products.
- Used variant IDs to distinguish between different product variants.
- Integrated Redux with the product cards, product detail pages, header, and shopping bag.
- Configured **Redux Persist** to maintain cart state across browser refreshes.
- Implemented notification middleware to trigger feedback when products are added or removed.

### Tech Stack

Next.js · React · JavaScript (JSX) · Tailwind CSS · TanStack Query · Redux Toolkit · Redux Persist · PostgreSQL · Drizzle ORM · Neon · Cloudinary · Material UI (MUI)

