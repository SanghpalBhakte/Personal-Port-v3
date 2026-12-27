# Sanghpal Bhakte

[Visit my portfolio](https://sanghpal-portfolio.vercel.app)

I started out making graphics for streamers. This is where I keep my design work alongside the apps I build and notes on how they came together.

The site uses Next.js and TypeScript. One small detail to look for on desktop is how the cursor changes. The effect respects reduced motion preferences.

[Technical reference and project structure](REFERENCE.md)

## Local Development

### 1. Prerequisites
- Node.js 18.18+ or 20+
- npm (or pnpm / yarn)

### 2. Setup
```bash
git clone https://github.com/SanghpalBhakte/Personal-Port-v3.git
cd Personal-Port-v3

# Install dependencies
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Configuration

Copy `.env.example` to create `.env.local`:
```bash
cp .env.example .env.local
```

### Default / Zero-Config Behavior (Without Environment Variables)
If no environment variables are configured, the application functions fully with safe local fallbacks:
- **Stats**: Tracked in an in-memory counter during the session (resets on server restart).
- **Rate Limiting**: Tracked via an in-memory sliding window limiter.
- **Contact Submissions**: Stored in-memory and logged to the server console.

### Production Environment Variables (Optional)
To enable distributed persistence and live email notifications across serverless cold starts:

| Variable | Description |
| :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL of your portfolio (e.g. `https://personal-port-v3.vercel.app`) |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST URL (for distributed stats & rate limiting) |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token |
| `RESEND_API_KEY` | Resend API key (for sending contact form emails) |
| `CONTACT_NOTIFICATION_EMAIL` | Target email address to receive contact notes (default: `sanghapal2006@gmail.com`) |

---

## Deploying to Vercel

1. Push your repository to GitHub:
   ```bash
   git push -u origin main
   ```
2. In the [Vercel Dashboard](https://vercel.com/new), select **"Import Project"** and choose your repository (`SanghpalBhakte/Personal-Port-v3`).
3. (Optional) Add your environment variables in the Vercel project settings.
4. Click **"Deploy"**.

---

## API Endpoints

- **`GET /api/health`**: Returns diagnostic information (uptime, environment, whether Redis / Resend are active).
- **`GET /api/projects`**: Returns structured portfolio project items.
- **`GET /api/stats`**: Returns view count and project likes along with storage mode (`"redis"` or `"memory"`).
- **`POST /api/stats`**: Increments views (`{ "action": "view" }`) or a project like (`{ "action": "like", "projectId": "clarity-desk" }`).
- **`POST /api/contact`**: Accepts `{ "name", "email", "message" }`, validates input, checks honeypot, and forwards notification.

---

## Verification & Quality Checks

Run these commands to verify codebase integrity:

```bash
# Type check and lint
npm run lint

# Production build
npm run build
```

---

## License
[MIT](LICENSE) © 2026 Sanghpal Bhakte
