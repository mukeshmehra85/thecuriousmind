# thecuriousmind
thecuriousmind instagram page

## Google Sheets API

The app uses OAuth for Google Sheets and reads the configured range. In Google
Cloud Console, enable the Google Sheets API and add
`http://localhost:3000/oauth2callback` as an authorized redirect URI for the
OAuth web client.

In PowerShell, point the app to the downloaded OAuth client JSON and set the
spreadsheet ID before running:

```powershell
$env:GOOGLE_OAUTH_CREDENTIALS = 'C:\path\to\client_secret.json'
$env:GOOGLE_SPREADSHEET_ID = 'your-spreadsheet-id'
npm run build
npm start
```

Open the authorization URL printed in the terminal and approve access. The
range defaults to `Sheet1!A1:C10`; override it with `GOOGLE_SHEETS_RANGE`.
OAuth credentials are read from the JSON file and are not stored in the source
code.

## Supabase — Quote Storage

Quotes are stored in Supabase as a JSONB payload (`title`, `body`, `caption`,
`hashtags`, `status`, `url`) with `status` defaulting to `"pending"` and
`url` defaulting to `""`.

1. Create a project at [supabase.com](https://supabase.com), then run
   [supabase/migrations/20261211000000_create_quotes.sql](/H:/DailyQuotes/appcode/thecuriousmind/supabase/migrations/20261211000000_create_quotes.sql)
   in the SQL Editor. This creates the `quotes` table, indexes, an
   `updated_at` trigger, and Row Level Security policies.
2. Copy `.env.example` values into `.env`:
   `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and optionally
   `SUPABASE_SERVICE_ROLE_KEY` (server-side only; bypasses RLS).
3. Use the repository in [src/supabase/quotes.ts](/H:/DailyQuotes/appcode/thecuriousmind/src/supabase/quotes.ts):

```typescript
import { createQuote, listQuotes, updateQuote, deleteQuote } from './supabase/index.js';

const quote = await createQuote({
  title: 'Morning Motivation',
  body: 'Start your day with purpose and positivity.',
  caption: '— Anonymous',
  hashtags: ['motivation', 'morning', 'quotes'],
  // status defaults to "pending", url defaults to ""
});

const pending = await listQuotes({ status: 'pending' });
await updateQuote(quote.id, { status: 'approved' });
await deleteQuote(quote.id);
```
