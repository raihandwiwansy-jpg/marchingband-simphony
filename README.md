# Marching Band Simphony Website

Website resmi berbasis Next.js App Router, React, JavaScript, Tailwind CSS, dan Framer Motion.

## Technology

- Next.js (App Router)
- React and JavaScript
- Tailwind CSS
- Framer Motion
- Lucide React
- GitHub REST API for persistent JSON content
- HTTP-only JWT session cookies
- bcrypt password hashing

## Local setup

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Configure the admin credentials as described below. Keep `.env.local` private and never commit it.
5. Run `npm run dev`.
6. Open `http://localhost:3000`.

## Environment variables

- `GITHUB_TOKEN`: fine-grained GitHub token with Contents write permission.
- `GITHUB_OWNER`: GitHub repository owner.
- `GITHUB_REPO`: repository name.
- `GITHUB_BRANCH`: content branch, normally `main`.
- `ADMIN_USERNAME`: administrator username or email.
- `ADMIN_PASSWORD_HASH`: bcrypt password hash.
- `AUTH_SECRET`: long random secret of at least 32 bytes.

Generate a password hash:

```bash
node -e "console.log(require('bcryptjs').hashSync('YOUR_PASSWORD',12))"
```

Set `ADMIN_USERNAME` to your chosen username, `ADMIN_PASSWORD_HASH` to the generated bcrypt hash, and `AUTH_SECRET` to a random secret of at least 32 bytes. In `.env.local`, escape each `$` in the bcrypt hash as `\$` because Next.js expands dollar-prefixed environment variables when loading env files. In Vercel's Environment Variables settings, enter the hash with its original, unescaped `$` characters. Keep real credentials out of `.env.example`, `NEXT_PUBLIC_*` variables, and Git.

## GitHub content

The local files in `content/` are fallback data. GitHub is used when all GitHub variables are configured:

- `content/site-settings.json`
- `content/training.json`
- `content/announcements.json`
- `content/organization.json`
- `content/members.json`
- `content/gallery.json`

The integration reads and updates these files through GitHub Contents API. Updates include the existing file SHA to avoid overwriting an unknown version. A credentials or API failure returns fallback content publicly and returns a clear API error in the dashboard.

## Admin

Open `/admin/login`. Configure `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, and `AUTH_SECRET`, then sign in. The dashboard is protected by server-side session validation and middleware. Login attempts are reasonably rate-limited per server instance.

The dashboard exposes JSON editing for each supported content file. Validate JSON before saving. For galleries, store external/static image URLs in JSON and keep large binaries outside JSON.

## Static images

Place approved images in `public/images/` and reference paths such as `/images/example.jpg`, or use a permitted external HTTPS URL. The supplied workspace image is not automatically used because it was not confirmed as an official organization asset.

Cloudinary uploads are supported by the protected `/api/admin/cloudinary-upload` server route. Configure:

- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `CLOUDINARY_UPLOAD_FOLDER` (optional)

When Cloudinary credentials are unavailable, the dashboard still accepts manual image URLs. Uploads never claim success unless Cloudinary returns a secure URL.

## Vercel

Import the repository in Vercel and add all environment variables in Project Settings. Set `GITHUB_BRANCH=main` and point GitHub variables to a dedicated content repository or the site repository. Add a custom domain and replace `replace-with-domain.example` in `app/robots.js` and `app/sitemap.js`.

No local filesystem writes are required for production content. GitHub is the persistent source of truth.

## Development

```bash
npm run dev
npm run build
npm run start
npm run lint
```

The public placeholder data must be replaced with verified organization information, official member names, photos, schedules, history, achievements, contact details, logo, and approved event imagery.
