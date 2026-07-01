# Implementation Plan

> 7-day practical plan for learning Medusa.js by building Campus Commerce Hub.

---

# Day 1 — Project Setup & Admin Basics

## Build

Set up the Medusa project and make the backend run successfully.

## Learn

- Node.js project structure
- npm scripts
- environment variables
- PostgreSQL connection
- Medusa Admin Dashboard
- Region
- Currency
- Sales Channel

## Code / Configure

- Create Medusa app
- Configure `.env`
- Connect PostgreSQL
- Run backend
- Open Admin Dashboard
- Create admin user
- Create Vietnam Region
- Create VND currency
- Create Campus Store sales channel

## Output

- Backend runs
- Admin Dashboard accessible
- Store API can be called from Postman

---

# Day 2 — Product Catalog

## Build

Create the first real product catalog.

## Learn

- Product
- Variant
- Category
- Collection
- SKU
- Product status
- Sales channel visibility

## Code / Configure

Create products:

- SGU Hoodie
- SGU Notebook
- Campus Tote Bag
- Freshman Starter Pack
- Java Backend Handbook

Create categories:

- Apparel
- Stationery
- Student Combo
- Digital Product

Create variants:

- Hoodie Black / S
- Hoodie Black / M
- Hoodie Black / L
- Hoodie White / M

## Output

- Products visible in Admin
- Products visible through Store API
- Products assigned to sales channel

---

# Day 3 — Pricing & Inventory

## Build

Make products sellable with price and stock.

## Learn

- Price list
- Region pricing
- Inventory item
- Stock location
- Reserved quantity
- Available quantity

## Code / Configure

Create prices:

- Hoodie: 350,000 VND
- Notebook: 45,000 VND
- Tote Bag: 120,000 VND
- Starter Pack: 499,000 VND
- Java Backend Handbook: 199,000 VND

Create inventory:

- Hoodie Black M: 10
- Hoodie Black L: 5
- Notebook: 100
- Tote Bag: 30
- Starter Pack: 15
- Handbook: 50

## Output

- Each variant has price
- Each variant has inventory
- Store API returns sellable products

---

# Day 4 — Cart & Checkout

## Build

Implement the basic buying flow.

## Learn

- Cart
- Line item
- Shipping method
- Payment session
- Checkout flow
- Order creation

## Code / Configure

Using Storefront or Postman:

- Create cart
- Add line item
- Update line item quantity
- Remove line item
- Add shipping method
- Select payment method
- Complete cart

## Output

- Cart can be created
- Product can be added to cart
- Order can be created
- Order appears in Admin

---

# Day 5 — Promotion & Customer

## Build

Add discount and customer behavior.

## Learn

- Promotion
- Campaign
- Promotion rule
- Customer
- Customer group

## Code / Configure

Create promotions:

- `SGU10`
    - 10% off
    - Minimum order: 200,000 VND

- `FRESHMAN50`
    - 50,000 VND off
    - Applies to Freshman Starter Pack

Create customer group:

- Students

Test:

- Apply promotion to cart
- Checkout with promotion
- Verify discount in order

## Output

- Discount code works
- Customer can checkout
- Order total is calculated correctly

---

# Day 6 — Custom Pickup Module

## Build

Create the first custom Medusa feature.

## Learn

- Custom Module
- Data model
- Service
- Migration
- Dependency injection
- Module isolation

## Code

Create folder:

```text
apps/backend/src/modules/pickup/
```

Create files:

```text
models/pickup-slot.ts
service.ts
index.ts
```

Create model:

```text
PickupSlot
- id
- campus
- start_time
- end_time
- max_capacity
- reserved_count
- is_active
```

Run:

```bash
npx medusa db:generate pickup
npx medusa db:migrate
```

Seed pickup slots:

- Campus A — 09:00 to 11:00
- Campus A — 13:00 to 15:00
- Campus B — 09:00 to 11:00

## Output

- Pickup module exists
- Database table created
- Pickup slots can be stored

---

# Day 7 — Custom API, Workflow & Subscriber

## Build

Connect the custom module to real checkout behavior.

## Learn

- Custom API route
- Request validation
- Workflow
- Workflow step
- Compensation
- Subscriber
- Event-driven architecture

## Code

Create APIs:

```text
GET /store/pickup-slots
POST /store/carts/:id/pickup-slot
```

Create workflow:

```text
reserve-pickup-slot-workflow
```

Workflow steps:

```text
Validate pickup slot
Check capacity
Increase reserved_count
Attach pickup slot to cart/order
Return result
```

Create subscriber:

```text
order.placed
```

Subscriber behavior:

```text
Log order id
Log customer email
Log pickup slot
Log payment method
```

## Output

- Customer can select pickup slot
- Full pickup slot is rejected
- Checkout reserves pickup slot
- Order placed event is logged

---

# Final Demo Flow

```text
Admin creates product
        ↓
Admin adds inventory
        ↓
Customer opens storefront
        ↓
Customer adds product to cart
        ↓
Customer applies SGU10
        ↓
Customer selects pickup slot
        ↓
Customer selects COD
        ↓
Customer completes checkout
        ↓
Order is created
        ↓
Pickup slot is reserved
        ↓
Subscriber logs order confirmation
        ↓
Admin fulfills order
```

---

# Daily Rule

Every day must update:

```text
DAILY_PROGRESS.md
NOTES.md
TASK_BOARD.md
```

When a new concept appears, update:

```text
GLOSSARY.md
```

When an architecture decision appears, update:

```text
DECISIONS.md
```

---

# Commit Plan

```text
day-1/setup-medusa
day-2/product-catalog
day-3/pricing-inventory
day-4/cart-checkout
day-5/promotion-customer
day-6/pickup-module
day-7/workflow-subscriber
```

---

# AI Prompt Per Day

## Day 1

```text
Read the Medusa project structure and explain the role of backend, storefront, medusa-config.ts, .env, package.json, and database connection. Do not modify files.
```

## Day 2

```text
Help me create a product catalog plan for Campus Commerce Hub in Medusa Admin. Explain Product, Variant, Category, Collection, and Sales Channel.
```

## Day 3

```text
Explain how pricing and inventory work in Medusa v2. Then guide me to configure price and stock for existing variants.
```

## Day 4

```text
Guide me through the Store API checkout flow using Postman. Include create cart, add item, shipping method, payment session, and complete cart.
```

## Day 5

```text
Help me create and test promotion codes SGU10 and FRESHMAN50. Explain how promotion rules affect cart total.
```

## Day 6

```text
Create an implementation plan for a Pickup Slot custom module in Medusa v2. Do not write code yet. Show files, model fields, service methods, migration steps, and tests.
```

## Day 7

```text
Implement the Pickup Slot Store API, reservation workflow, and order placed subscriber step by step. Do not modify unrelated files.
```