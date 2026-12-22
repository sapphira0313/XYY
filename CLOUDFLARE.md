# Cloudflare Pages shared navigation storage

The site uses a Pages Function at `/api/navigation` backed by D1. Create the
database, apply the schema, and bind it to the Pages project before deploying:

1. Create a D1 database from this repository:

   ```sh
   npx wrangler d1 create zhiniao-navigation
   ```

2. In **Cloudflare Dashboard → Workers & Pages → your Pages project → Settings
   → Functions → D1 database bindings**, add a binding named
   `NAVIGATION_DB` and select the database created above.
3. Apply the schema to that database:

   ```sh
   npx wrangler d1 execute zhiniao-navigation --remote \
     --file=./migrations/0001_create_navigation_state.sql
   ```

4. Trigger a new Pages deployment. Pages Functions are deployed from the
   repository's `functions/` directory.

The browser loads the latest shared data from D1 on each page load and writes
changes to D1. Local storage remains as a browser-side cache and fallback if the
Pages Function is unreachable. The `/api/navigation` write endpoint is shared
by all visitors and has no authentication; use Cloudflare Access or add an
authenticated write policy before exposing edits to untrusted visitors.
