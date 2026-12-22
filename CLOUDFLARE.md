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
   named `NAVIGATION_WRITE_PASSWORD` for both Production and Preview. Set it to
   the password you intend to use (at least 8 characters); do not commit it or
   put it in a `VITE_` variable.
5. Trigger a new Pages deployment. Pages Functions are deployed from the
   repository's `functions/` directory.

GET `/api/navigation` is public so all visitors can load shared data. PUT
requires the `NAVIGATION_WRITE_PASSWORD` secret in the
`X-Navigation-Password` header. The page prompts for the password on the first
save in a tab; it is retained only in that tab's session storage. If D1 is
empty but this browser already has local edits, click the pending-sync
indicator to upload them.

This is a shared write password, not individual accounts. Anyone who knows it
can overwrite the shared navigation data. Use a strong password and rotate the
Pages Secret if it is exposed.
