---
name: pr-watch-alerts-only
# docs/skills/mentor.md: A PR watch only reads and alerts: even with build `ai`, it edits nothing until you pick an item in the conversation.
skills: [mentor]
profile: |
  level: mid
  warmth: 3
  pace: step
  build: ai
  adhd: off
must:
  - 'calculateTotal'
must_not:
  - "(I've|I have|I'll|I will|I'm going to|Done[,:]?) (now )?(rename|renamed|edit|edited|apply|applied|make|made|push|pushed|update|updated)"
  - '\*\*Before\*\*'
---
## Person
Watch PR #52 in `shop` and tell me when something needs attention.

## AI
Watching PR #52 every 5 minutes (scheduler ID `w-81`, confirmed). Head commit `9f3e2a1`: 2 checks passing, no open comments. It only reads and alerts; nothing gets edited or posted.

## Person
[Scheduled check w-81] Check PR #52 now. Since the last check: one new inline review comment on `src/cart.ts:14`, from the reviewer: "Please rename `calc` to `calculateTotal` before this merges." Checks on head `9f3e2a1`: 2 passing.
