# Medusa Skill Learning Roadmap

> Roadmap based on `.agents/skills/learning-medusa`.
> Goal: learn Medusa development by building a real Brands feature end to end.

---

# Overall Goal

Build a Brands system in Medusa:

- Create brands through a custom Admin API.
- Link brands to Medusa products without modifying core product models.
- Display and manage brand data in the Medusa Admin dashboard.

By the end, you should understand the full Medusa extension pattern:

```text
Module
  -> Workflow
  -> API Route
  -> Module Link
  -> Workflow Hook
  -> Query
  -> Admin Widget / UI Route
```

---

# Progress Dashboard

| Stage | Topic | Status | Output |
| --- | --- | --- | --- |
| Setup | Prerequisites and project check | Not started | Medusa project ready |
| Lesson 1 | Build custom features | Not started | Brand module and POST `/admin/brands` |
| Lesson 2 | Extend Medusa core features | Not started | Brands linked to products |
| Lesson 3 | Customize Admin dashboard | Not started | Brand widget and Brands admin page |
| Final Review | Test, explain, and commit | Not started | Working feature and learning notes |

Estimated total time: 2-3 hours.

---

# Prerequisites

Before Lesson 1, confirm:

- [ ] Medusa backend project is initialized.
- [ ] Node.js dependencies are installed.
- [ ] Database is configured and running.
- [ ] Admin dashboard can open at `http://localhost:9000/app`.
- [ ] You can run `npm run build`.
- [ ] You can run Medusa commands such as `npx medusa db:migrate`.

Useful checks:

```bash
npm run build
npm run dev
npx medusa db:migrate
```

---

# Lesson 1: Build Custom Features

Time: 45-60 minutes

## What You Build

A custom Brand feature with:

- Brand data model.
- Brand module service.
- Database migration.
- `createBrandStep`.
- `createBrandWorkflow`.
- `POST /admin/brands` API route.
- Request validation middleware.

## What You Learn

- What a Medusa module is.
- Why modules should stay isolated.
- Why mutations should go through workflows.
- Why API routes should stay thin.
- How rollback compensation works in workflow steps.

## Main Architecture

```text
Admin HTTP request
  -> API route validates input
  -> API route executes workflow
  -> Workflow runs steps
  -> Step calls Brand module service
  -> Brand module writes to database
```

## Checkpoints

- [ ] Brand module files exist under `src/modules/brand`.
- [ ] Brand model uses Medusa DML.
- [ ] Module is registered in `medusa-config.ts`.
- [ ] Migration is generated and applied.
- [ ] `npm run build` succeeds.
- [ ] `createBrandWorkflow` creates a brand.
- [ ] Compensation function can roll back created brand.
- [ ] `POST /admin/brands` creates a brand through the workflow.

## Expected Output

```bash
curl -X POST "http://localhost:9000/admin/brands" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  --data '{ "name": "Acme" }'
```

Expected result: response contains a created `brand`.

---

# Lesson 2: Extend Medusa Core Features

Time: 45-60 minutes

## What You Build

Integration between custom Brands and Medusa Products:

- Brand-product module link.
- Link table migration.
- Product creation hook consumer.
- `additional_data.brand_id` support on product creation.
- Query route for retrieving brands with products.

## What You Learn

- Why not to add `brand_id` directly to Medusa's Product model.
- How module links preserve module isolation.
- How workflow hooks extend core workflows without forking Medusa.
- How `additional_data` passes custom input into core routes.
- How `query.graph()` retrieves linked data.

## Main Architecture

```text
Product Module <-> Module Link <-> Brand Module

createProductsWorkflow
  -> productsCreated hook
  -> custom link creation step
  -> product connected to brand
```

## Checkpoints

- [ ] `src/links/product-brand.ts` exists.
- [ ] Link migration runs successfully.
- [ ] `npm run build` succeeds.
- [ ] Product can be created with `additional_data.brand_id`.
- [ ] Product can be queried with `fields=+brand.*`.
- [ ] Brand can be queried with linked products.

## Expected Output

Create a product with a brand:

```bash
curl -X POST "http://localhost:9000/admin/products" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  --data '{
    "title": "Acme Widget",
    "additional_data": {
      "brand_id": "brand_123"
    }
  }'
```

Retrieve product with brand:

```bash
curl "http://localhost:9000/admin/products/prod_123?fields=+brand.*" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

# Lesson 3: Customize Admin Dashboard

Time: 45-60 minutes

## What You Build

Admin UI support for Brands:

- Medusa JS SDK client for Admin.
- Product Brand widget.
- Paginated `GET /admin/brands` route.
- Brands UI route in the Admin dashboard.
- Table/list view for brands and linked products.

## What You Learn

- Difference between Admin widgets and Admin UI routes.
- How Admin UI calls backend routes through the Medusa JS SDK.
- How React Query should load display data.
- How to use Medusa UI components for admin extensions.

## Main Architecture

```text
Admin page
  -> React Query
  -> Medusa JS SDK
  -> Custom Admin API route
  -> Query graph
  -> Brand and product data
```

## Checkpoints

- [ ] `src/admin/lib/sdk.ts` exists.
- [ ] Product Brand widget appears on product detail page.
- [ ] Widget loads brand data on page mount.
- [ ] `GET /admin/brands` supports pagination.
- [ ] Brands UI route appears in Admin.
- [ ] Brands table/list displays brand data.
- [ ] Loading and empty states are handled.

## Expected Output

- Open `http://localhost:9000/app`.
- Navigate to a product detail page.
- See a Brand section/widget.
- Navigate to the Brands page.
- See a paginated list of brands.

---

# Verification Pattern

At each checkpoint, we will use this loop:

1. Explain the concept.
2. Implement the smallest working piece.
3. Run the required command.
4. Review the code.
5. Answer one or two understanding questions.
6. Fix errors immediately.
7. Continue only when the checkpoint works.

Core verification commands:

```bash
npm run build
npx medusa db:migrate
npm run dev
```

---

# Error Handling Plan

When an error appears, do not skip it. Record:

- Command that failed.
- Full error message.
- File being edited.
- What was expected.
- What actually happened.

Then use the skill troubleshooting guide:

- `.agents/skills/learning-medusa/troubleshooting/common-errors.md`
- `.agents/skills/learning-medusa/troubleshooting/verification-guide.md`

---

# Learning Notes To Fill In

## Concepts I Can Explain

- [ ] Module
- [ ] Data model
- [ ] Module service
- [ ] Workflow step
- [ ] Workflow compensation
- [ ] API route
- [ ] Validation middleware
- [ ] Module link
- [ ] Workflow hook
- [ ] Query graph
- [ ] Admin widget
- [ ] Admin UI route
- [ ] Medusa JS SDK

## Commands I Used

```bash

```

## Errors I Solved

| Date | Error | Root Cause | Fix |
| --- | --- | --- | --- |
|  |  |  |  |

---

# Skill Source Map

This roadmap is based on:

- `.agents/skills/learning-medusa/SKILL.md`
- `.agents/skills/learning-medusa/lessons/lesson-1-custom-features.md`
- `.agents/skills/learning-medusa/lessons/lesson-2-extend-medusa.md`
- `.agents/skills/learning-medusa/lessons/lesson-3-admin-dashboard.md`
- `.agents/skills/learning-medusa/checkpoints/`
- `.agents/skills/learning-medusa/architecture/`
- `.agents/skills/learning-medusa/troubleshooting/`

Related implementation guardrails:

- `.agents/skills/building-with-medusa/SKILL.md`
- `.agents/skills/building-admin-dashboard-customizations/SKILL.md`

