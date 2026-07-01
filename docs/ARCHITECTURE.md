# System Architecture

---

# High Level Architecture

Customer

↓

Storefront (Next.js)

↓

Store API

↓

Medusa Backend

↓

Commerce Modules

↓

Database

---

# Commerce Modules

Product

Inventory

Cart

Order

Pricing

Promotion

Payment

Fulfillment

Customer

---

# Custom Modules

Pickup Module

↓

Workflow

↓

Subscriber

↓

Admin Widget

---

# Folder Structure

apps/backend

src/

api/

modules/

subscribers/

workflows/

jobs/

scripts/

links/

admin/

---

# Request Flow

Customer

↓

Storefront

↓

Store API

↓

Workflow

↓

Commerce Modules

↓

Database

↓

Response

---

# Event Flow

Order Created

↓

Event Bus

↓

Subscriber

↓

Log

↓

Notification

↓

Analytics