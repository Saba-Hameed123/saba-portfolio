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

## Portfolio presentation
- Keep section spacing and project-card geometry in shared presentation constants in `src/routes/index.tsx` so all sections and both project states stay visually consistent.

## Color theme
- All colors come from tokens in `src/styles.css`; components never hard-code colors. Why: one place to retheme.
- Text-colored tokens (`accent`, `primary`, `skill`, `muted-foreground`) must pass WCAG AA on the page background; purely decorative tints use `sage` and `peach` (borders, chip fills) with a text token on top. Why: the light decorative shades fail as text.
- Dark panels (footer) add the `surface-ink` class, which re-points text and accent tokens for a dark surface. Why: keeps component classes identical on light and dark surfaces.

## Home hero
- The hero terminal card is a light glass card; its window dots use the decorative `dot-*` tokens, never as text. Why: those shades fail contrast.
- The Home section lives in `src/components/portfolio/Hero.tsx`; its motion (orbs, ring glow, fade-in) is CSS in `src/styles.css` and is switched off under `prefers-reduced-motion`. Why: keeps the animated part isolated from the other sections.
- Timed text (the typing line) starts only after mount when motion is allowed and always has a visible pause button; its phrases come from `heroRoles` in `data.ts`. Why: accessibility and one source for the copy.
