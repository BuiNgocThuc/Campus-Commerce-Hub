# Business Domain

---

# Actors

Customer

Administrator

Warehouse Staff

---

# Core Entities

Product

Variant

Inventory

Cart

Order

Customer

Promotion

Pickup Slot

Payment

Fulfillment

---

# Business Rules

Every Product

↓

Has many Variants

Every Variant

↓

Has Inventory

Every Cart

↓

Can create one Order

Every Order

↓

Has one Payment

Every Order

↓

Has one Fulfillment

Campus Pickup

↓

Requires Pickup Slot

Pickup Slot

↓

Maximum Capacity = 20