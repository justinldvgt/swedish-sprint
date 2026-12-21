<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Learning content (words, grammar topics, reading texts) lives as typed data in `src/data/`; pages only render it. Why: content grows without touching page code.
- All scoring and scheduling rules (word review intervals, streak, XP, answer checking) are pure functions in `src/lib/progress.ts` and `src/lib/text.ts`, tested in `src/test/`. Why: the rules stay testable without a browser.
- A learner's progress is one JSON document per user in `learning_progress`, read and written from the browser through `useProgress`. Why: one small record per learner, protected by row-level security.
- Signed-in pages live under `src/routes/_authenticated/`; its `route.tsx` is the only sign-in gate, and `AuthProvider` holds the only auth listener.
