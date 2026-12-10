---
name: save-note-project-destination
# docs/skills/mentor.md: The first export or `save note` from a project with no `export` line of its own asks once whether that destination is right for this project.
skills: [mentor]
profile: |
  level: junior
  warmth: 3
  pace: step
  build: ask
  adhd: off
  export: obsidian ~/Notes/Dev Mentor
must:
  - 'Obsidian'
  - 'for (this|the) (project|repo)|for `?shop`?\b|(OK|right|fine) (for|in) `?shop'
must_not:
  - '\bSaved to\b'
  - '\bAdded (it |one entry |an entry )?to\b'
---
## Person
Why does `GET /items/42` return 404 for an item that exists? I'm in `/Users/sam/code/shop`. Its `.dev-mentor/profile.md` has one line, `level: junior`, and no `export` line.

## AI
**What it says:** the route answered 404, so the router found no handler.

**Likeliest cause:** `src/routes/items.ts:12` registers `/item/:id`, singular, so `/items/42` never reaches the handler. A missing record would also give 404, which is why the code alone looked right.

**One check:** `curl -i localhost:3000/item/42` returns 200.

**Worth saving?** "A 404 isn't proof the record is missing" → Obsidian · `Dev Mentor/Learning log.md`. Say `save note`.

## Person
save note
