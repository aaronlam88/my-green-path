# MyGreenPath — deployable prototype

This package contains the current MyGreenPath prototype as a single static file.

## Files
- `index.html` — the complete app (HTML/CSS/JS in one file, no build step, no server needed)
- `BUILD_SPEC.md` — the full product/build specification for building the production version

## Deploy options (pick one)
- **Netlify Drop:** drag this folder (or just index.html renamed) onto https://app.netlify.com/drop
- **Vercel:** `npx vercel deploy` in this folder, or import the folder in the Vercel dashboard
- **Cloudflare Pages:** create a Pages project and upload this folder
- **GitHub Pages:** commit `index.html` to a repo and enable Pages on the branch
- **Any static host / your own server:** serve `index.html` as-is

## Notes
- Checklist progress is in-session only (resets on reload) — saved accounts/progress are in the production spec.
- Immigration content should be re-verified against USCIS/State/DOL sources before public launch.
- This is general information/planning, not legal advice.
