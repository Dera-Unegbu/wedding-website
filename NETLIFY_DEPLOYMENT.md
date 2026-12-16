# Netlify deployment

The repository includes a `netlify.toml` for the static invitation and a legacy RSVP function. The public RSVP form submits to Formspree and does not depend on Google Apps Script. Connect the repository to Netlify with the repository root as the base directory; Netlify will use:

- Build command: `npm run build`
- Publish directory: `inviteeq.com`
- Functions directory: `netlify/functions`
- Node.js: 22

The root `index.html` forwards visitors to `/invite/gkdk/invitation-2/`, so the site's base URL opens the same invitation.

The Formspree RSVP requires no environment variables. `WHATSAPP_NUMBER` defaults to the invitation's WhatsApp contact number and can be overridden at build time. Only set `APPS_SCRIPT_URL` if you still need the legacy `/api/rsvp` endpoint. Do not put secrets in the repository.

The `/api/rsvp` rewrite is retained for compatibility with the legacy function. Before deploying, run `npm test`; after deployment, confirm the invitation loads at `/invite` and test a Formspree submission.
