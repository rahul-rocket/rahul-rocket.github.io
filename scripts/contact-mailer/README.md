# Contact form mailer

GitHub Pages cannot send email, so both contact forms POST to a Google Apps Script web
app that emails the owner from their own Google account. No SMTP password is involved.

```
form (apps/web, apps/web-v2) --POST--> Apps Script web app --MailApp--> owner's inbox
```

| Piece | Where |
| --- | --- |
| The script | [Code.gs](./Code.gs), pasted by hand into script.google.com |
| Its tests | `pnpm contact-mailer:test` |
| Its public URL | `NEXT_PUBLIC_CONTACT_ENDPOINT` in `.github/workflows/deploy-pages.yml` |

With that variable empty, both forms open the visitor's mail app with the message filled in.

## Set up

Sign in as the account that should send and receive the mail.

1. Open <https://script.google.com>, choose **New project**, and name it "Portfolio contact form".
2. Replace everything in `Code.gs` with this folder's [Code.gs](./Code.gs), then save.
3. Choose `sendTestEmail` in the toolbar and click **Run**. Approve access when asked. Google
   warns that it hasn't verified the app, because it is your own private script: choose
   **Advanced**, then **Go to Portfolio contact form**. The only permission it needs is to
   send email as you. A test email should arrive.
4. Choose **Deploy > New deployment**, type **Web app**, with **Execute as: Me** and
   **Who has access: Anyone**. "Anyone with a Google account" does not work, because
   visitors are not signed in.
5. Copy the web app URL, which ends in `/exec`. Opening it should show "The contact form
   mailer is running."
6. Set it as `NEXT_PUBLIC_CONTACT_ENDPOINT` in the deploy workflow. It is public by design.

## Change the script

Edit `Code.gs` here, run the tests, and paste it into the project. Then use **Deploy >
Manage deployments > Edit > Version: New version**. A *new deployment* would get a new URL
and leave the site calling the old one.

## Limits

- `DAILY_LIMIT` caps messages per UTC day. Past it, the forms offer email instead.
- There is no per-visitor limit, because Apps Script does not expose the caller's IP. If spam
  becomes a problem, add a challenge such as Cloudflare Turnstile and verify it in the script.
- Failures are listed under **Executions** in the Apps Script editor.
