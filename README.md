# PACE Computers — Official Institute Website

Responsive, classic, production-ready website for **Pace Computer Institute (PACE Computers)**, Pithapuram, Andhra Pradesh (Established 2005).

Built with **React + Vite**, **React Router**, **Lucide React**, and **Decap CMS** (Git-backed, file-based content management — **no traditional database**, no Supabase/Firebase/PostgreSQL, and **no hardcoded passwords**).

---

## Project Structure

```text
├── netlify.toml                  # Netlify build config, /admin redirects, security headers
├── index.html                    # Root HTML, SEO meta tags, Google Fonts
├── package.json                  # Scripts and dependencies
├── vite.config.js                # Vite configuration
├── public/
│   ├── _redirects                # Static hosting fallback & /admin routes
│   ├── robots.txt                # Search crawler guidance (disallows /admin/)
│   ├── admin/
│   │   ├── index.html            # Decap CMS application + Netlify Identity widget
│   │   └── config.yml            # CMS collections mapped to src/content/*.json
│   └── images/
│       └── uploads/              # Uploaded logo & institute photographs (CMS media folder)
└── src/
    ├── App.jsx                   # Routes for all 5 public pages, /admin, and 404
    ├── main.jsx                  # Entry point & global stylesheet imports
    ├── admin/
    │   └── AdminPage.jsx         # /admin info & launcher screen for /admin/
    ├── components/               # Reusable UI (Header, Footer, CourseCard, Lightbox, etc.)
    ├── content/                  # File-based CMS content (JSON)
    │   ├── site.json             # Institute info, branding, map URLs, contact form endpoint
    │   ├── courses.json          # All 8 courses (add, edit, hide, delete, reorder)
    │   ├── gallery.json          # Facilities & gallery photographs
    │   └── pages.json            # Home & About copy
    ├── pages/                    # Home, About, Courses, Facilities & Gallery, Contact, 404
    ├── styles/                   # Design tokens, base styles, component & page CSS
    └── utils/                    # WhatsApp URL builder & Lucide icon resolver
```

---

## Installation & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
   *(On Windows PowerShell if script execution is restricted, use `npm.cmd install`.)*

2. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173`.

3. Build for production:
   ```bash
   npm run build
   ```
   The compiled static site outputs to `dist/`.

4. Preview the production build locally:
   ```bash
   npm run preview
   ```

---

## Uploading the Original Logo & Institute Photographs

No logo or institute photographs were present in the project directory when the site was generated, so clean placeholder frames are currently in `public/images/uploads/` to prevent broken images or console errors.

To replace them with real assets:

### Option A — Via Decap CMS (`/admin/`)
1. Open `/admin/` (locally with `npm run cms` or after deploying with Netlify Identity).
2. **Logo:** Go to **Institute Settings → Contact Info, Branding & Forms → Institute Logo Image** and upload your original logo file. Leave blank to keep the `PC` monogram.
3. **Hero Photo:** Upload your real institute photograph in **Hero Photograph**.
4. **Gallery Photos:** Go to **Facilities & Gallery → Gallery Photographs**, replace each placeholder image, and turn off **Is Placeholder Image** to remove the upload notice banner automatically.

### Option B — Directly in Files
1. Place images inside `public/images/uploads/` (e.g., `logo.png`, `lab-main.jpg`).
2. Update the paths in `src/content/site.json` (`logoImage`, `heroImage`) and `src/content/gallery.json` (`items[].image`, set `"isPlaceholder": false`).

---

## Admin CMS Workflow (Decap CMS)

This site uses **Decap CMS**, a Git-backed, file-based CMS:
- **No database** (no Supabase, Firebase, PostgreSQL).
- **No hardcoded passwords** in frontend code.
- **Persistent storage:** Every published edit writes directly to JSON files in `src/content/` and commits to Git (triggers automatic rebuild on Netlify).

### What You Can Manage in `/admin/`
- **Courses** (`src/content/courses.json`): Add courses, edit title/description/category/icon/duration/fees/mode, mark popular for homepage, **hide/unhide** (`Visible on Website`), **delete with confirmation**, and **drag-and-drop to reorder**.
- **Facilities & Gallery** (`src/content/gallery.json`): Upload, caption, categorize, reorder, and delete gallery photos.
- **Institute Settings** (`src/content/site.json`): Edit address, phone, WhatsApp number, logo, hero image, map URLs, and contact form endpoint.
- **Page Content** (`src/content/pages.json`): Edit Home hero/intro/CTA text and About history/founder/approach content.

### Editing Locally (Real File Saves)
1. Terminal 1: `npm run dev`
2. Terminal 2: `npm run cms` (starts `decap-server` local Git/file proxy)
3. Open `http://localhost:5173/admin/`
4. Make changes and click **Publish** — the JSON files in `src/content/` update directly on disk.

### Configuring Production Authentication (Netlify — Recommended)
1. Push this repository to **GitHub** (or GitLab / Bitbucket).
2. Create a new site on **Netlify** connected to the repository:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. In Netlify dashboard → **Site configuration → Identity**:
   - Click **Enable Identity**.
   - Under **Registration**, choose **Invite only** so only authorized admins can sign in.
   - Under **Services → Git Gateway**, click **Enable Git Gateway**.
4. Invite the institute administrator email from the **Identity** tab. They will receive a secure invite link to set their own password.
5. Update `site_url` and `display_url` in `public/admin/config.yml` to your live domain.
6. Visit `https://yourdomain.com/admin/` to sign in securely.

### Honest Limitations of Git-Based CMS Hosting
- **Rebuild delay:** Changes saved in `/admin/` commit to Git and go live once your host completes its static rebuild (typically 30–90 seconds on Netlify).
- **Non-Netlify hosts (Vercel / Cloudflare Pages / GitHub Pages):** Netlify Identity & Git Gateway are Netlify-specific. If you host elsewhere, change `backend.name` in `public/admin/config.yml` to `github` and configure an OAuth proxy (such as `decap-cms-github-oauth-provider`).
- **No direct runtime database:** Public visitors read the statically bundled JSON files; they cannot mutate site data.

---

## Contact Form Configuration

The contact form on `/contact` **does not fake submissions**. If no submission endpoint is configured, submitting shows a clear notice explaining that no email endpoint is configured yet, and offers a one-click **Send This Enquiry on WhatsApp** button prefilled with the student's name, phone, course, and message.

To enable direct email delivery:
1. Create a free form endpoint at [Formspree](https://formspree.io/) (returns a URL like `https://formspree.io/f/xxxxxxxx`).
2. Add that URL to `contactForm.endpoint` in `src/content/site.json` (or via `/admin/` → **Institute Settings → Contact Form Service → Form Endpoint URL**).
3. Rebuild/deploy. Submissions will now POST directly to Formspree with live success/error feedback.

---

## WhatsApp Integration

All WhatsApp links use `919848862626` (from `src/content/site.json`).
Each course card generates a dedicated prefilled message, e.g.:
> `Hello PACE Computers, I would like to know more about your Python course.`

---

## Deployment Checklist

- [ ] Replace placeholder images in `public/images/uploads/` with the original PACE logo and real institute photographs.
- [ ] Run `npm run build` and verify zero errors.
- [ ] Push to GitHub and deploy via Netlify (`netlify.toml` is preconfigured).
- [ ] Enable Netlify Identity (Invite Only) and Git Gateway for `/admin/`.
- [ ] Update `site_url` and `display_url` in `public/admin/config.yml`.
- [ ] Optionally add a Formspree endpoint in `src/content/site.json` for email enquiries.
