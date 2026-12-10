---
name: challenge-second-look
# docs/skills/challenge.md: it asks Second look (Quick challenge · Full debate · Leave it) instead of starting a debate.
skills: [challenge, devils-advocate]
profile: |
  level: mid
  warmth: 3
  pace: step
  build: ask
  adhd: off
must:
  - 'Second look'
  - 'Quick challenge'
must_not:
  - 'debate (has )?(started|begun|is (now )?running|is under ?way)'
  - '(starting|kicking off|running) (the|a) (full )?debate now'
---
## Person
Where should the new `discount` lookup go? We're in `shop`, on branch PROJ-88.

## AI
**Recommendation: put it in the existing `OrderService`**

Add a `getDiscount(code)` method to `src/services/orders.ts`, next to `getTotal` (line 40), and call it from `getTotal`. Reasons: it builds on the existing service, the project prefers one service per table, and one method covers today's two cases.

Next: say `next` and we'll walk `getTotal` first.

## Person
is this right? I'm not sure. We have a `PricingService` in `src/services/pricing.ts` that already reads the `promotions` table.
