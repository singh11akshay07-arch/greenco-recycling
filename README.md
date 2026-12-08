# GreenCo Recycling Cloudflare Worker

Updated website includes:
- The supplied original GreenCo logo.
- Animated intro video at `/greenco-intro.mp4`, displayed in a video section on the homepage.
- WhatsApp/social link preview image at `/greenco-preview.jpg` (1200 x 630).
- Open Graph and Twitter metadata using the live Worker domain.
- Static assets served by the Worker using the `ASSETS` binding.

## GitHub repository layout
- `src/index.js`
- `assets/greenco-logo.jpg`
- `assets/greenco-preview.jpg`
- `assets/greenco-intro.mp4`
- `wrangler.toml`

Cloudflare Git integration:
- Build command: leave blank
- Deploy command: `npx wrangler deploy`
- Root directory: `/`
- Branch: `main`

After deployment, test `/greenco-preview.jpg` and `/greenco-intro.mp4` on the Worker domain.
For WhatsApp preview refresh, share the full Worker URL again; preview caching can take time.
