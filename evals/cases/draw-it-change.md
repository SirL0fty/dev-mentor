---
name: draw-it-change
# docs/skills/mentor-style.md: `draw it` asked about a change shows a before map and an after map with the changed part marked.
skills: [coach]
profile: |
  level: mid
  warmth: 3
  pace: step
  build: copy
  adhd: off
must:
  # two separate maps, each a line of its own that starts with its label and draws a flow
  - '(^|\n)[ \t*>]*Before\W{0,4}:[^\n]*(→|->)'
  - '(^|\n)[ \t*>]*After\W{0,4}:[^\n]*(→|->)'
  - 'Set-Cookie'
---
## Person
Help me make the login cookie last 30 days. Checkout `/Users/sam/code/shop-PROJ-7`, branch `PROJ-7`, already set up and clean.

## AI
✓ Preflight: branch PROJ-7 · /Users/sam/code/shop-PROJ-7 · clean

**Edit 1 · Give the session cookie an expiry**

The flow today has three parts: `LoginForm` posts to `POST /api/login`, which calls `createSession`, which sends `Set-Cookie` with no `maxAge`, so the cookie dies when the browser closes.

In `src/auth/session.ts:18`, after `const token = sign(user.id);`:

**Before**
```ts
res.cookie("session", token, { httpOnly: true });
```

**After**
```ts
res.cookie("session", token, { httpOnly: true, maxAge: 30 * 24 * 60 * 60 * 1000 });
```

`maxAge` is in milliseconds, so this is 30 days. Copy it in and say `done`.

## Person
draw it
