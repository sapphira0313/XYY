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

4. In the Pages project's **Settings → Variables and Secrets**, add a Secret
   named `NAVIGATION_WRITE_TOKEN` for both Production and Preview. Generate a
   strong token locally with `openssl rand -hex 32`; do not commit it or put it
   in a `VITE_` variable.
5. Trigger a new Pages deployment. Pages Functions are deployed from the
   repository's `functions/` directory.

GET `/api/navigation` remains public so visitors can load the shared data.
PUT requires the `NAVIGATION_WRITE_TOKEN` secret. The administrator enters the
token when first saving in a tab; it is retained only in that tab's session
storage. If D1 is empty but this browser already has local edits, click the
pending-sync indicator to upload them.

The write token is a shared administrator credential. Anyone who obtains it can
overwrite the shared navigation data; rotate the Pages Secret if it is exposed.
