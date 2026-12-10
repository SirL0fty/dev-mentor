# Getting it to them

Ask once, after the document is saved, offering only options that work in this session. An HTML file is the default.

**Share** · How should this reach them?
- HTML file (default) · One page that opens in any browser, with an optional password. You send it yourself.
- Markdown file · The saved Markdown as it is; it reads well in GitHub, Slack and most editors.
- `<connected tool>` · Saves it in a tool you already use, such as Notion, Confluence or a Slack canvas.

Show a connected tool only if this session has a tool for it. Never upload to a public paste site or any service they didn't choose.

## Markdown file

Give the full path of the saved Markdown. Done.

## HTML file

Make an HTML page next to the saved Markdown: for an outcome, fill [outcome.html](../assets/outcome.html); for a plan, use its styles and the plan's own sections. A Markdown plan must be turned into HTML first, because the password script only encrypts what it's given. The page is one self-contained file that opens in any browser and loads nothing from the network. Escape `&`, `<` and `>` in every piece of recorded text you put into it (`&amp;`, `&lt;`, `&gt;`), so a reviewer's reply can't add markup. Ask once, with the picker if there is one:

**Password** · Lock the file with a password?
- No password (default) · Send the file as it is. Anyone who gets it can read it.
- Add a password · They need a password you send separately to open it.

- **No password:** give the full path of the HTML page. Done.
- **Add a password:** the person runs the script themselves, so the AI never sees the password and it never lands in this chat's history. Never run it yourself, and never ask them to paste the password back. Give them:
  1. **The exact command**, with full paths: `node <this skill>/scripts/protect.mjs <page.html> <page-locked.html>`.
  2. **Where to type it:** a terminal window on their machine (on macOS, the Terminal app; in VS Code, **Terminal → New Terminal**), not this chat.
  3. **What they'll see:** one line, the password, such as `abcde-fghjk-mnpqr-stuvw`, and a new file `<page-locked.html>` that opens in any browser and asks for it. Nothing is uploaded. Run anywhere but a terminal, it writes nothing and says to use one.

  Then tell them: *"Send the file and the password by different routes (for example, the file by email and the password in a chat). The title stays visible; everything else is locked. It doesn't expire: anyone with both can open it. Don't save the password in a file."* Name the one file to send (`<page-locked.html>`), and offer to delete the unlocked HTML page (the Markdown stays). If they don't have `node` (`node --version` fails), say so and give the unlocked file instead.

## Connected tool

Write the report into the tool with its own tools (a page, a canvas, a document), read it back, and give the link. Say who can see it, as the tool reports it. Never change sharing or access settings unless they ask.

## Feedback

When feedback comes back, record who said what, update the document where the evidence supports it, and keep disagreements visible. Feedback doesn't approve building anything. Return to the lesson step you came from.
