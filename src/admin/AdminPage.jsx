import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, ArrowUpRight, FileJson, GitBranch, Terminal, Info } from 'lucide-react';
import siteData from '../content/site.json';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { withBaseUrl } from '../utils/assetUrl';

export function AdminPage() {
  return (
    <>
      <SeoHead
        title={`Admin CMS | ${siteData.displayName}`}
        description="Git-backed Decap CMS content management panel for PACE Computers."
      />

      <PageHeader
        eyebrow="Content Management"
        title="Admin Panel (Decap CMS)"
        lead="Persistent, file-based, Git-backed administration with no traditional database and no hardcoded passwords."
        breadcrumbLabel="Admin"
      />

      <section className="section section--ivory">
        <div className="container container--narrow">
          <div className="contact-card" style={{ borderTopColor: 'var(--color-gold)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <Lock size={24} style={{ color: 'var(--color-forest)' }} aria-hidden="true" />
              <h2 style={{ fontSize: '1.5rem' }}>Open Decap CMS Dashboard</h2>
            </div>

            <p style={{ color: 'var(--color-text-muted)' }}>
              The PACE Computers admin panel runs as a dedicated static CMS application at{' '}
              <code className="code-inline">/admin/</code>. All edits save directly to JSON content
              files in the repository rather than browser memory or <code className="code-inline">localStorage</code>.
            </p>

            <div style={{ margin: '1.5rem 0' }}>
              <a href={withBaseUrl('/admin/')} className="btn btn--primary btn--lg">
                Launch Decap CMS (/admin/)
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <Link to="/" className="btn btn--outline btn--lg" style={{ marginLeft: '0.75rem' }}>
                Back to Website
              </Link>
            </div>

            <div className="notice" style={{ marginTop: '1.5rem' }}>
              <Info size={19} aria-hidden="true" />
              <div>
                <strong>Authentication &amp; Hosting Note:</strong> No production password is stored
                in frontend code. In production on Netlify, sign-in is protected by{' '}
                <strong>Netlify Identity + Git Gateway</strong>. For local editing against files on
                disk, start the local CMS proxy with <code className="code-inline">npm run cms</code>{' '}
                in a separate terminal while <code className="code-inline">npm run dev</code> is running.
              </div>
            </div>
          </div>

          <div className="cards-grid cards-grid--3" style={{ marginTop: '1.5rem' }}>
            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden="true">
                <FileJson size={20} />
              </div>
              <h3>Managed Files</h3>
              <p>
                Edits persist to <code className="code-inline">src/content/courses.json</code>,{' '}
                <code className="code-inline">site.json</code>,{' '}
                <code className="code-inline">gallery.json</code>, and{' '}
                <code className="code-inline">pages.json</code>.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden="true">
                <GitBranch size={20} />
              </div>
              <h3>Git-Backed Workflow</h3>
              <p>
                Add, edit, hide/unhide, delete (with confirmation), and drag-to-reorder courses —
                every published change commits to Git.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden="true">
                <Terminal size={20} />
              </div>
              <h3>Local Proxy Command</h3>
              <p>
                Run <code className="code-inline">npm run cms</code> alongside the dev server, then
                open <code className="code-inline">/admin/</code> to edit locally.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
