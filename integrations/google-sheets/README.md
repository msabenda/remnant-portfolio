# Contact form → Google Sheets

The site is static (GitHub Pages), so the contact form posts straight to a Google Apps Script web app that appends each message to a Google Sheet and, optionally, emails you.

## 1. Create the sheet and script

1. Create a new Google Sheet, for example "Portfolio messages".
2. In the sheet, open **Extensions → Apps Script**.
3. Replace the contents of `Code.gs` with [`contact.gs`](./contact.gs) and save.

## 2. Deploy it as a web app

1. Click **Deploy → New deployment**, then the gear icon → **Web app**.
2. Set **Execute as: Me** and **Who has access: Anyone**.
3. Click **Deploy** and approve the permissions (Sheets, and Gmail if `NOTIFY_BY_EMAIL` is on).
4. Copy the **Web app URL**. It ends in `/exec`.

Open that URL in a browser. You should see `{"ok":true,"service":"portfolio-contact"}`.

If you edit the script later, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.

## 3. Connect the site

- **GitHub Pages:** in the repository, go to **Settings → Secrets and variables → Actions → Variables** and add `CONTACT_ENDPOINT` with the `/exec` URL. Then re-run the deploy workflow.
- **Local dev:** put `NEXT_PUBLIC_CONTACT_ENDPOINT=<the /exec URL>` in `.env.local`.

If no endpoint is set, the form falls back to opening the visitor's email app.

## Notes

- The URL is visible in the site's JavaScript. That is expected for a static site. The script validates input, ignores bots that fill the hidden field, allows one message per email per minute, and stores values as text so a message can't inject spreadsheet formulas.
- New rows get the status "New". Change it to "Replied" as you answer them.
