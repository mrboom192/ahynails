# D1 migrations

Empty on purpose. The initial release uses **external scheduling** (Acuity or
Square), so no database is needed.

If the custom booking system is selected later, its D1 schema migrations live
here and are applied with:

```bash
npx wrangler d1 migrations apply ahynails-db --remote
```

See the "Custom booking" section of the root README for the planned design.
