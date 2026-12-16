# Netlify deployment

The repository includes a `netlify.toml` for the static invitation and a legacy RSVP function. The public RSVP form is hosted by Jotform and does not depend on Google Apps Script. Connect the repository to Netlify with the repository root as the base directory; Netlify will use:

- Build command: `npm run build`
- Publish directory: `inviteeq.com`
- Functions directory: `netlify/functions`
- Node.js: 22

The Jotform RSVP requires no environment variables. Only set `APPS_SCRIPT_URL` if you still need the legacy `/api/rsvp` endpoint. Do not put live values in the repository.

The `/api/rsvp` rewrite is retained for compatibility with the legacy function. Before deploying, run `npm test`; after deployment, confirm the invitation loads at `/invite` and test a Jotform submission.
