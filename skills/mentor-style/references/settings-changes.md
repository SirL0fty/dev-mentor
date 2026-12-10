# Saving a settings change

Read this whenever a setting is about to change: quick commands, `change <setting>`, `reset settings`, reverts and imports included.

1. **Log it before saving.** Add one line to `settings-history.md` in the same folder as the profile you're changing, with the time and each setting's before → after, and keep the latest 20 lines. With no profile, keep the same lines in the conversation, so `revert` can use them:

   ```text
   2026-10-30 11:51 · level: vibe → new · build: copy → me
   ```

2. **Save it where it came from.** Update that line in the profile it came from: the project file if it has that line, otherwise `~/.dev-mentor/profile.md`. If there's no profile, offer once to save.
3. **Confirm in one line** naming the file and the one change: *"Saved to ~/.dev-mentor/profile.md: tone is now balanced (was direct)."*
