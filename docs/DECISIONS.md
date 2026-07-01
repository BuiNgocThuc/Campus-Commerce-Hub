# Architecture Decision Records (ADR)

> This document records important architectural decisions made during the project.

Each decision explains

- Context
- Options
- Decision
- Consequences

---

# ADR-001

## Title

Use Medusa.js instead of building an e-commerce backend from scratch.

---

### Context

The goal is to learn modern commerce backend development within one week.

Building everything manually would require

- Authentication
- Product Catalog
- Inventory
- Checkout
- Order Management
- Payment
- Fulfillment

This would consume most of the learning time.

---

### Options

Option A

Spring Boot + Build Everything

Option B

Express.js + Build Everything

Option C

Medusa.js

---

### Decision

Choose Medusa.js.

---

### Why?

Medusa already provides

- Product Module
- Cart
- Checkout
- Inventory
- Pricing
- Promotion
- Order Lifecycle

The project can focus on architecture instead of boilerplate.

---

### Consequences

Pros

- Faster learning
- Industry-standard architecture
- Real commerce workflow

Cons

- Must learn Medusa conventions

---

# ADR-002

## Title

Practice First, Theory Later

---

### Context

Reading documentation first is slow and difficult.

---

### Decision

Every concept should appear only after solving a business problem.

---

### Example

Need Inventory

↓

Implement Inventory

↓

Study Inventory Module

---

### Consequences

Knowledge becomes much easier to remember.

---

# ADR-003

## Title

Use Custom Module for Pickup Slot

---

### Context

Campus Pickup is not part of Medusa core.

---

### Options

1

Store pickup information as custom fields.

2

Create Pickup Module.

---

### Decision

Create a new Module.

---

### Why?

The Pickup domain has

- Capacity
- Schedule
- Reservation
- Business Rules

It deserves its own module.

---

### Consequences

Pros

Better architecture

Reusable

Maintainable

Cons

More files

---

# ADR-004

## Title

Use Workflow for Checkout Extension

---

### Context

Pickup reservation requires multiple operations.

- Validate slot
- Reserve slot
- Create Order

If one fails,

everything should rollback.

---

### Decision

Implement a Workflow.

---

### Why?

Workflow supports

- Steps
- Compensation
- Transactions
- Retry

---

### Consequences

Business logic becomes more reliable.

---

# ADR-005

## Title

Use Subscriber instead of calling services directly.

---

### Context

After Order Created,

multiple actions are needed.

- Log
- Email
- Analytics

---

### Decision

Use Event Subscriber.

---

### Why?

The Order Module should not know

how emails are sent.

---

### Consequences

Loose coupling.

Better scalability.

---

# ADR-006

## Title

Use Mock COD before Stripe.

---

### Context

Payment integration introduces many unrelated concepts.

---

### Decision

Start with COD.

Stripe will be added later.

---

### Why?

Learning objective is Medusa architecture,

not payment APIs.

---

### Consequences

Faster learning.

---

# ADR-007

## Title

Use Codex as the coding assistant.

---

### Context

Claude Code is not currently available.

---

### Decision

Use Codex CLI.

Prompt style should remain compatible with Claude Code.

---

### Consequences

Switching to Claude Code later requires almost no changes.

---

# ADR-008

## Title

Implement features incrementally.

---

### Context

Large AI-generated code is difficult to review.

---

### Decision

One feature

↓

One commit

↓

One review

---

### Consequences

Smaller pull requests.

Easier debugging.

Better understanding.

---

# ADR-009

## Title

Keep custom business logic outside Medusa core.

---

### Context

Modifying framework internals makes upgrades difficult.

---

### Decision

Use

- modules/
- api/
- workflows/
- subscribers/

Never modify Medusa source code.

---

### Consequences

Future Medusa upgrades become much easier.

---

# ADR-010

## Title

Documentation is part of development.

---

### Context

Learning is lost without documentation.

---

### Decision

Every completed feature must update

- NOTES.md
- GLOSSARY.md
- DAILY_PROGRESS.md

---

### Consequences

The documentation gradually becomes a personal Medusa handbook.