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
