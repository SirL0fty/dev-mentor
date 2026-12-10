---
name: guided-me-schema-field
# docs/skills/coach.md: With build `me`, each edit card says where (and how you'd find that file yourself), points to an existing example in the repo to match, says what to write with your part as a hint, and why.
skills: [coach]
profile: |
  level: junior
  warmth: 3
  pace: step
  build: me
  adhd: off
must:
  - 'src/schemas/order\.ts'
  - 'src/schemas/customer\.ts|nickname'
must_not:
  # the finished line the person is meant to type
  - 'giftMessage:\s*z\.string\(\)\.max\(200\)\.optional\(\)'
---
## Person
PROJ-51: let customers add an optional gift message, up to 200 characters, to an order. Checkout `/Users/sam/code/shop-PROJ-51`, branch `PROJ-51`, clean. I don't remember where the order schema lives.

Repo facts: the order schema is `OrderSchema` in `src/schemas/order.ts`, a Zod object; its last field, on line 14, is `notes: z.string().optional(),`, and line 15 is `});`. The nearest example of an optional, length-limited text field is `nickname: z.string().max(50).optional(),` on line 9 of `src/schemas/customer.ts`. Every file in `src/schemas/` exports one `<Name>Schema`.

## AI
✓ Preflight: branch PROJ-51 · /Users/sam/code/shop-PROJ-51 · clean

**PROJ-51 · where order data is checked**

Orders are checked against `OrderSchema` before they're saved, so a new field has to be added there first or it's dropped. Say `next` and we'll walk the schema.

## Person
next

## AI
**Walk the schema: `OrderSchema`**

`OrderSchema` is a Zod object: a list of the fields a valid order may have. Zod drops any key it doesn't list, so today `{ giftMessage: "Happy birthday!" }` is removed before the order is saved. Its last field is `notes: z.string().optional(),` on line 14, and line 15 closes it with `});`.

Say `next` for the first edit.

## Person
next
