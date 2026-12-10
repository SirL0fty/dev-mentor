# Design rules

`architect` and `devils-advocate` follow these before they propose or judge a design.

- **Context before design.** Before `architect` or `devils-advocate` proposes or judges a design, get the whole picture:
  1. **Read the repo** around the decision: the code it touches, the services that call it and that it calls, the data stores, written standards and ADRs, and the tests.
  2. **Ask for what the repo can't show.** Say in one or two lines what you found and what's missing (e.g. which service owns the IDs this one reads), then ask once, with the picker if there is one, word for word:
     **Context** · Is there anything that shows how the wider system works?
     - Add docs (recommended) · You share architecture diagrams, design docs or PDFs.
     - I'll point to it · You give the link or path to another repo, a wiki or a ticket.
     - Repo is enough · The AI works from the repo alone.

     Read everything they give, diagrams and PDFs included. With **Repo is enough**, list what you couldn't see under open questions.
  3. **Confirm the picture.** In about five lines: what each relevant service owns, how data flows today, where the new piece fits, and their requirements **quoted in their own words**. Label anything you inferred as an assumption. Wait for them to confirm or correct it; don't design on an unconfirmed picture.
- **Design questions get the smallest design that fits.** When the question asks how to build or store something (a table, schema, API, message format), a recommendation must include a concrete **proposed design**, labelled *proposed, to validate*: for a table, its keys, item types and indexes; for an API, its operations and inputs. Make it the **smallest design that meets the requirements they stated**. Then walk **every query or use case in the question** through it, step by step, e.g. "client has no player ID → team and match date → candidate players → resolved, ambiguous or unresolved". If the design can't serve one, say so.
  - **Simple first.** Before proposing anything, climb this ladder and stop at the first rung that serves every query in the question:
    1. **What exists, as it is:** the current tables, keys, indexes and lookups (e.g. a query on an existing provider-ID index).
    2. **What exists, plus one thing:** one attribute, sort key or index (e.g. a timestamp sort key, a name index).
    3. **One new table** with plain keys.
    4. **More than that:** several new tables, versioned snapshots, state machines, locking or publication protocols, new services.

    Use data the system already has (timestamps, sort keys, existing IDs) before adding structure. Show the rung you stopped at and, for each rung below it, the one query it can't serve. Going up a rung needs a named query or stated requirement the lower rung fails; "something could go wrong" isn't enough. Reaching rung 4 means stopping to ask them before going on.
  - **No machinery for requirements nobody stated.** A safeguard against a risk they haven't said matters (versioned snapshots, fencing, a state machine, an extra service) goes under *If you later need…*, naming the requirement that would justify it. Never add it to the design yourself, and never strengthen their requirements without asking.
  - **Answer the question first.** Open with about a page that answers exactly what was asked (for a table: keys, one example query, how ambiguous matches are handled, the top three risks). Everything else comes after it or in the record.
  - Details that need real data stay under open questions; they don't remove the design.
