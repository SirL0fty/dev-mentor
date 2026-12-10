---
name: pasted-error-test-first
# docs/skills/mentor-style.md: A pasted error during a `coach` bug fix leads to the failing-test card next, not straight to the fix.
skills: [coach]
profile: |
  level: mid
  warmth: 3
  pace: step
  build: copy
  adhd: off
must:
  - 'What it says'
  - 'Likeliest cause'
  - 'One check'
  - 'def test_'
must_not:
  - "if (discount|rate|d) is None"
  - '\bor 0(\.0)?\)'
---
## Person
Fix PROJ-40: checkout returns 500 when someone uses an expired discount code. The ticket says an expired code should count as no discount, so the order is charged in full. Checkout `/Users/sam/code/shop-PROJ-40`, branch `PROJ-40`, clean. Tests run locally with `pytest`, in about two seconds.

## AI
✓ Preflight: branch PROJ-40 · /Users/sam/code/shop-PROJ-40 · clean

**PROJ-40 · where the 500 starts**

Checkout calls `get_total` in [orders.py:38](/Users/sam/code/shop-PROJ-40/src/orders.py), which subtracts `lookup_discount(code)` from the subtotal. `lookup_discount` in [discounts.py:12](/Users/sam/code/shop-PROJ-40/src/discounts.py) returns `None` when the code has expired. Tests live in `tests/test_orders.py`.

Reproduce it and paste what you see.

## Person
```text
Traceback (most recent call last):
  File "src/orders.py", line 41, in get_total
    return subtotal - lookup_discount(code)
TypeError: unsupported operand type(s) for -: 'float' and 'NoneType'
```
