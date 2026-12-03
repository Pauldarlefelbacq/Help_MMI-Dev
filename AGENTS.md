# Agent instructions

## Styling
- Before adding or changing styles, check `main.css` and reuse its existing CSS variables and conventions.
- Do not invent new colors, spacing values, or other design tokens when an existing variable or pattern fits. Keep the app visually consistent.

## Routing
- Follow the routing setup and conventions already used in the app.
- When adding or changing a page, use the existing route structure and navigation patterns; avoid introducing a new routing approach.
- Ensure links and navigation point to valid existing routes.
- For any question consult the official documentation on Nuxt and stick to its best industry standards. https://nuxt.com/docs/4.x/directory-structure

## Component approach
- When implementing a component always make it so it can be reused somewhere else.

## Coding approach
- When implementing something always keep it as simple as possible.
- Use as much components as possible when making something

## API contract
- Treat `../Help_MMI-API/contract.md` and `../Help_MMI-API/openapi.json` as the source of truth for API behavior. Keep them consistent with `openapi.json`; do not invent fields or routes.
- All bodies and responses use JSON and camelCase property names. Identifiers are integers. Dates are ISO 8601 UTC strings. Optional API fields may be `null`.
- Use the existing Nuxt API integration pattern, or add a shared composable/helper for API calls. Do not scatter raw `$fetch` configuration through components.
- Configure API calls to use a single API base URL and proxy `/api` through Nuxt where necessary. Keep `/api/...` route paths in application code rather than exposing or hardcoding a second host.
- Authentication uses the HTTP-only `sid` session cookie, not a Bearer token and not `localStorage`.
- Browser requests must include credentials for session-protected routes. With a same-origin Nuxt proxy this is normally handled by the proxy; for direct cross-origin calls, use `credentials: "include"` with `$fetch`/`$fetch.raw`.
- Never send `isAdmin`, author, IUT, or sponsorship child fields that the API derives from the authenticated session. Use the request schemas in OpenAPI exactly and never send unknown fields.
- Check response status and the `ApiError` shape:
  ```ts
  interface ApiError {
    error: {
      code: string
      message: string
      fields?: Record<string, string[]>
    }
  }
  ```
- Display validation field errors from `error.fields` when available. Handle `401` as unauthenticated, `403` as forbidden, `404` as missing, `409` as conflict, and `422` as validation failure. Do not expose SQL, passwords, hashes, or infrastructure details.

## API resources
- Register and login via `/api/auth/register` and `/api/auth/login`. Refresh the current account with `/api/auth/me`; destroy it with `/api/auth/logout`.
- Public IUT and category reads are available, as are public published content reads. A list of content is a paginated `Page<TextContent>` with `items`, `page`, `pageSize`, `total`, and `totalPages`.
- Use `page` (default `1`) and `pageSize` (default `20`, maximum `100`) for paginated routes. An out-of-range page is a valid `200` with an empty `items` array.
- Search and filter content with `idIut`, `idCategorie`, and `q`. Preserve `TextContent.isFavorite`: it is `false` for visitors and indicates the current session user's favorite.
- Only display and edit resources the current session can access. Admin IUT scope, admin category scope, content draft visibility, content ownership, comment ownership, report access, and sponsorship acceptance rules come from the contract; do not duplicate authorization in the UI as security.
- Category management is global for administrators. Contact and content management are restricted to the administrator's IUT. Comments FAQ are separate from text content and replies are loaded with `/api/commentaires/{id}/reponses`.
- Create payloads:
  - registration: `nom`, `prenom`, `mail`, `password`, `anneeEtude`, optional `specialite` and `idIut`
  - login: `mail`, `password`
  - contact: `service`, `description`, `mail`, optional `horaires`, `telephone`, `lat`, `lng`
  - category: `label`
  - text content: `text`, optional `isDraft` and `idCategorie`
  - FAQ comment: `text`, optional `commentaireParent`
  - report: `text`
  - sponsorship: `idUserParrain`
- Respect idempotence and state transitions: favorites use `PUT` and `DELETE`, report status changes use `PATCH` with `statut`, and sponsorship acceptance only sends `isAccepted: true`.