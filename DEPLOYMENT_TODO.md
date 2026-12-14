# Vercel deployment to-do

- [ ] Resolve or remove the Vercel CLI development dependency's 35 npm audit findings. The production dependency audit currently reports zero vulnerabilities.
- [ ] Verify the Google Apps Script `doPost` handler accepts `name`, `attending`, `email`, optional `phone`, and optional `message`, then returns JSON `{"success":true}` only after recording the RSVP.
- [ ] Sign in to Vercel, link this repository/project, and configure `APPS_SCRIPT_URL` and `WHATSAPP_NUMBER` in the Vercel project environment.
- [ ] Run a local Vercel smoke test without sending a real RSVP, then deploy to production.
- [ ] Verify the public invitation route and confirm a deliberate test RSVP appears in the Google Sheet and triggers the expected email.
- [ ] Push the deployment commit if/when ready.
