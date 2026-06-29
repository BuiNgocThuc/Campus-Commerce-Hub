# Campus Commerce Hub

> Project-based learning project for mastering Medusa.js v2 through building a real-world e-commerce backend.

---

# 1. Project Overview

## Objective

Campus Commerce Hub is a university merchandise and student supplies platform built on top of Medusa.js.

Instead of learning Medusa from isolated examples, this project focuses on implementing every important commerce feature through a realistic business scenario.

The project will gradually evolve from a simple product catalog into a complete commerce platform including inventory management, checkout, promotions, fulfillment, payment, workflows, custom modules and event-driven architecture.

---

## Business Scenario

A university wants an internal online shopping system for students.

Students can

- Browse products
- View product variants
- Add products to cart
- Apply discount codes
- Select delivery or campus pickup
- Pay by Cash On Delivery (Mock)
- Place orders
- View order history
- Re-order previous purchases

Administrators can

- Manage products
- Manage inventory
- Manage stock locations
- Manage pricing
- Create promotions
- Fulfill orders
- Manage pickup schedules
- View payment status

---

## Learning Goals

This project is designed to cover nearly every important Medusa feature.

Core topics include

- Product Catalog
- Variants
- Inventory
- Sales Channels
- Pricing
- Cart
- Checkout
- Order Lifecycle
- Promotion
- Shipping
- Payment
- Fulfillment
- Customer
- Event Subscribers
- Workflows
- Custom Modules
- Module Links
- Custom API
- Admin Extensions
- Storefront Integration

---

# 2. Architecture Diagram

```text
                        +----------------------+
                        |      Customer        |
                        +----------+-----------+
                                   |
                                   |
                          Next.js Storefront
                                   |
                      Store API (REST)
                                   |
        ------------------------------------------------
                        Medusa Backend
        ------------------------------------------------

      Product Module
      Cart Module
      Order Module
      Customer Module
      Pricing Module
      Promotion Module
      Inventory Module
      Payment Module
      Fulfillment Module

                     │
                     │

         Custom Pickup Module
         Custom API Routes
         Custom Workflows
         Event Subscribers

                     │

               PostgreSQL Database
```

---

## Folder Structure

```text
medusa_learning/

│
├── medusa-app/
│   ├── apps/
│   │      ├── backend/
│   │      └── storefront/
│   │
│   └── package.json
│
├── docs/
│
└── prompts/
```

---

# 3. Local Setup

## Requirements

- Node.js 20+
- npm
- PostgreSQL
- Git
- VSCode
- Codex CLI (temporary replacement for Claude Code)

---

## Clone

```bash
git clone <repository>
```

---

## Install

```bash
npm install
```

---

## Configure environment

```bash
cp .env.template .env
```

---

## Run backend

```bash
npm run dev
```

---

## Run storefront

```bash
npm run dev
```

---

## Admin Dashboard

```
http://localhost:9000/app
```

---

## Storefront

```
http://localhost:8000
```

---

# 4. Environment Variables

Example

```env
DATABASE_URL=

MEDUSA_ADMIN_EMAIL=

MEDUSA_ADMIN_PASSWORD=

JWT_SECRET=

COOKIE_SECRET=

STORE_CORS=http://localhost:8000

ADMIN_CORS=http://localhost:7001

AUTH_CORS=http://localhost:8000
```

Additional variables will be added during later phases when payment providers or external services are introduced.

---

# 5. API List

## Store APIs

### Products

```
GET /store/products
```

List products

---

### Product Detail

```
GET /store/products/:id
```

---

### Cart

```
POST /store/carts
```

Create cart

---

### Add Line Item

```
POST /store/carts/:id/line-items
```

---

### Update Cart

```
POST /store/carts/:id
```

---

### Apply Promotion

```
POST /store/carts/:id/promotions
```

---

### Complete Cart

```
POST /store/carts/:id/complete
```

---

## Custom APIs

### Pickup Slots

```
GET /store/pickup-slots
```

Return available pickup slots.

---

### Select Pickup Slot

```
POST /store/carts/:id/pickup-slot
```

Assign pickup slot to current cart.

---

## Admin APIs

Product Management

Inventory Management

Order Management

Promotion Management

Fulfillment

---

# 6. Test Instructions

The project should be tested incrementally.

## Phase 1

- Backend starts successfully
- Admin Dashboard accessible
- PostgreSQL connected

---

## Phase 2

- Create Product
- Create Variant
- Create Inventory

---

## Phase 3

- Browse Products
- Add to Cart
- Update Quantity
- Remove Item

---

## Phase 4

- Apply Promotion

Expected:

Order total decreases correctly.

---

## Phase 5

Checkout

Expected:

Order successfully created.

---

## Phase 6

Pickup Module

Expected:

Cannot reserve a full pickup slot.

---

## Phase 7

Workflow

Expected:

Order automatically reserves pickup slot.

---

## Phase 8

Subscriber

Expected:

Order placed event writes log.

---

# 7. Codex Workflow (Temporary Replacement for Claude Code)

Until Claude Code is available, Codex CLI will be used as the AI coding assistant.

The workflow should remain compatible with Claude Code so that switching tools later requires minimal changes.

---

## Rule 1

Never ask Codex to implement a large feature at once.

Instead:

```
Plan

↓

Review

↓

Implement

↓

Review

↓

Refactor
```

---

## Rule 2

Always implement one feature only.

Example

❌ Bad

> Build checkout system.

✅ Good

> Implement Product Variant model only.

---

## Rule 3

Ask Codex to explain before writing code.

Example

```
Read the Medusa codebase.

Explain how Product Variant works.

Do not modify any files.
```

---

## Rule 4

Implement in very small steps.

Example

Task 1

Create PickupSlot model.

Task 2

Generate migration.

Task 3

Create service.

Task 4

Create API.

Task 5

Create workflow.

---

## Rule 5

Always ask for code review.

Example

```
Review this implementation.

Find bugs.

Find Medusa best practice violations.

Do not modify code.
```

---

## Rule 6

Never blindly accept generated code.

Always verify

- naming
- architecture
- dependency injection
- Medusa conventions
- transaction handling
- workflow consistency

---

# 8. Known Limitations

Current project intentionally simplifies several production features.

## Payment

Uses Mock Cash On Delivery only.

No Stripe integration.

---

## Shipping

Manual fulfillment only.

No third-party logistics.

---

## Authentication

Uses Medusa default authentication.

No OAuth.

---

## Email

Subscriber logs messages only.

No email provider.

---

## Notifications

No SMS or Push Notification.

---

## Deployment

Local development only.

Deployment will be covered after the project is completed.

---

## Performance

No caching.

No Redis optimization.

No horizontal scaling.

---

# Project Milestones

| Day | Topic |
|------|------|
| 1 | Environment + Product Catalog |
| 2 | Variants + Inventory |
| 3 | Cart + Checkout |
| 4 | Promotions + Orders |
| 5 | Custom Module |
| 6 | Workflows + Subscribers |
| 7 | Admin Extension + Refactoring |

---

# Project Philosophy

Practice first.

Theory second.

Every new concept should be introduced only after solving a real business requirement.

The goal is not only to learn Medusa APIs, but to understand why Medusa is designed the way it is.