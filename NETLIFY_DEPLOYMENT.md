# Netlify deployment

The repository includes a `netlify.toml` for the static invitation and the RSVP function. Connect the repository to Netlify with the repository root as the base directory; Netlify will use:

- Build command: `npm run build`
- Publish directory: `inviteeq.com`
- Functions directory: `netlify/functions`
- Node.js: 22

Set these site environment variables in Netlify's site configuration. Do not put their live values in the repository:

- `WHATSAPP_NUMBER`: the couple's WhatsApp number with country code, digits only, 8-15 digits. It is required during the build to generate the invitation's runtime config.
- `APPS_SCRIPT_URL`: the HTTPS Google Apps Script `/exec` deployment URL. The RSVP function reads it at runtime.

Set variables for each deploy context that should have a working RSVP (for example, production and deploy previews). `APPS_SCRIPT_URL` is only used server-side by the function.

The `/api/rsvp` rewrite routes RSVP submissions to the Netlify function while keeping the invitation's existing endpoint unchanged. Before deploying, run `npm test`; after deployment, confirm that the invitation loads and that a controlled RSVP is recorded correctly.
