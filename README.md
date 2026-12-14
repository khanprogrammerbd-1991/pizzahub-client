# PizzaHub — Full-Stack Multi-Vendor Artisan Pizza Marketplace

PizzaHub is a full-stack food ordering and multi-vendor restaurant management platform built with **Next.js 16 (App Router)**, **Express.js**, **MongoDB Atlas**, **Better Auth (Asymmetric JWT + Google OAuth)**, **Tailwind CSS / DaisyUI**, and **Stripe Checkout**.

## Live Links
- **Frontend (Client):** https://your-client-name.vercel.app
- **Backend (API Server):** https://pizzahub-server-mocha.vercel.app/

## Core Features
- **Role-Based Access Control (RBAC):** Dedicated experiences for **Customers**, **Vendors**, and **Admins** secured via Better Auth EdDSA/Ed25519 asymmetric JWTs (`JWKS`) and live account moderation checks.
- **Public Menu & Pizza Customizer:** Debounced search, category filters, price caps, sorting, pagination, and size-based ordering (`/menu`, `/menu/[id]`).
- **Real-Time Order Lifecycle:** Server-computed order pricing (preventing client price tampering) with 4-stage live progress tracking (`Pending` → `Preparing` → `Out for Delivery` → `Delivered`).
- **Vendor Store Console:** Full CRUD menu management (Create, Edit modal, Pause/Enable availability, Delete), incoming order status controls, and **Vendor Premium ($19.99)** Stripe upgrade for unlimited menu items and Featured placement.
- **Admin Governance Console:** Platform revenue KPIs, user search & role filtering, instant account block/unblock with session purging, menu moderation, and customer support inbox.
- **Stripe Sandbox Checkout:** End-to-end hosted checkout for customer orders and vendor upgrades backed by cryptographically verified webhooks (`stripe.webhooks.constructEvent`).

## Tech Stack
- **Frontend:** Next.js 16, React, Tailwind CSS v4, DaisyUI v5, Lucide Icons, React Hot Toast
- **Backend:** Node.js, Express.js, MongoDB Native Driver (`pizzaHubDB`), Better Auth, `jose`, Stripe SDK