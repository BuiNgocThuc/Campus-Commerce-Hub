# Medusa Glossary

> Quick reference for important Medusa.js concepts.

---

# How to use this document

Whenever you encounter an unfamiliar term while developing, look it up here first.

Every definition should answer three questions:

1. What is it?
2. Why does it exist?
3. When should I use it?

---

# Product

## What is it?

A product represents something that can be sold.

Example

- Hoodie
- Notebook
- Backpack

---

## Why?

A product is the top-level business object shown to customers.

---

## Related Concepts

- Variant
- Category
- Collection

---

# Variant

## What is it?

A purchasable version of a product.

Example

Hoodie

- Black / M
- Black / L
- White / M

---

## Why?

Different variants usually have different

- SKU
- Inventory
- Price

Customers always buy a Variant, not the Product itself.

---

# SKU

Stock Keeping Unit.

A unique identifier for one purchasable item.

Example

```
HD-BLK-M
```

---

# Inventory Item

Represents physical stock.

Example

Black Hoodie M

Stock = 20

---

# Stock Location

Represents where inventory is stored.

Examples

- Main Warehouse
- SGU Campus
- District 1 Store

---

# Region

Defines commerce rules for a market.

Usually includes

- Currency
- Taxes
- Payment Providers
- Shipping Providers

Example

Vietnam Region

Currency

VND

---

# Currency

Defines how prices are displayed.

Example

VND

USD

EUR

---

# Sales Channel

Represents where products are sold.

Examples

Website

Mobile App

POS

Marketplace

---

# Category

Logical grouping.

Example

Stationery

Merchandise

Books

---

# Collection

Marketing grouping.

Examples

Back To School

Summer Sale

New Arrivals

---

# Cart

Temporary shopping container.

Customer edits a Cart before placing an Order.

---

# Line Item

One row inside a Cart.

Contains

- Variant
- Quantity
- Price

---

# Checkout

The process of converting

Cart

↓

Order

---

# Order

Represents a completed purchase.

Orders should never be edited directly.

---

# Promotion

Business rule that changes pricing.

Examples

10% Discount

Buy 2 Get 1

Free Shipping

---

# Payment Session

Represents the current payment attempt.

Not the payment itself.

---

# Payment Provider

Responsible for communicating with payment gateways.

Examples

Stripe

PayPal

COD

---

# Fulfillment

Represents product delivery.

Examples

Shipping

Pickup

Digital Download

---

# Fulfillment Provider

Responsible for delivering goods.

Examples

Manual

FedEx

DHL

---

# Customer

Represents a registered buyer.

---

# Customer Group

Logical customer segmentation.

Examples

Students

VIP

Staff

---

# Module

A self-contained business component.

Examples

Inventory Module

Order Module

Pickup Module

---

# Module Link

Connects two independent modules.

Instead of foreign keys.

---

# Workflow

A sequence of business operations.

Example

Checkout

↓

Reserve Inventory

↓

Create Payment

↓

Create Order

↓

Emit Events

---

# Step

A single action inside a Workflow.

---

# Compensation

Rollback action when a Workflow fails.

---

# Subscriber

Listens to system events.

Example

Order Created

↓

Send Email

---

# Event Bus

The communication system between modules.

Modules don't call each other directly.

They publish events.

---

# API Route

HTTP endpoint.

Examples

GET /store/products

POST /store/carts

---

# Service

Contains business logic.

Should not contain HTTP logic.

---

# Repository

Handles database operations.

---

# Migration

Changes database schema.

Never edit production tables manually.

---

# Admin Dashboard

The management interface for administrators.

---

# Storefront

Customer-facing application.

Usually built with Next.js.

---

# Plugin

Reusable extension that adds new functionality.

---

# Provider

External service integration.

Examples

Payment

Notification

Storage

Search

---

# Dependency Injection (DI)

Technique used by Medusa to provide services automatically.

Avoid creating services manually with new.

---

# Transaction

Ensures multiple database operations succeed or fail together.

---

# Idempotency

Running the same request multiple times produces the same result.

Important for payment and checkout.

---

# Event-Driven Architecture

Modules communicate using events instead of direct method calls.

Benefits

- Loose coupling
- Scalability
- Better maintainability

---

# Commerce Module

Core business modules provided by Medusa.

Examples

Product

Order

Inventory

Pricing

Promotion

Payment

Fulfillment

---

# Custom Module

A business module created by developers.

Example

Pickup Slot

Student Membership

Campus Reservation

---

# Learning Note

Do not memorize these definitions.

Understand them through implementation.

Every time a new feature is completed,

come back and update this document.