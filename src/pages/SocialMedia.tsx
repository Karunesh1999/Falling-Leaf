import React from 'react'
import { Link } from 'react-router-dom'
import { MobileShell } from '../components/MobileShell'

export const SocialMedia: React.FC = () => {
  return (
    <MobileShell className="justify-between pb-xl">
      <div>
        {/* Header */}
        <header className="bg-primary text-on-primary px-page-margin py-base flex items-center justify-between">
          <Link
            to="/contact"
            aria-label="Back to Contact"
            className="w-9 h-9 rounded-full bg-deep-green flex items-center justify-center text-on-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <h1 className="font-headline text-headline-sm text-on-primary">Social Media</h1>
          <span className="w-9" />
        </header>

        <main className="px-page-margin pt-lg flex flex-col gap-lg">
          <section className="flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg text-on-surface">Follow Falling Leaf</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Connect with Falling Leaf on our official social channels for recent outdoor projects and seasonal updates.
            </p>
          </section>

          <section className="flex flex-col gap-md">
            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="bg-surface rounded-lg border border-outline p-lg flex items-center justify-between gap-md shadow-sm hover:border-secondary transition-colors duration-state-change"
            >
              <div className="flex items-center gap-md">
                <div className="w-12 h-12 rounded-md bg-surface-soft flex items-center justify-center text-primary">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 9H16V6h-2.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13V9.5c0-.3.2-.5.5-.5z" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-title text-title-md text-on-surface">Facebook</h3>
                  <span className="font-body text-body-sm text-on-surface-variant">Falling Leaf Official</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
                open_in_new
              </span>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="bg-surface rounded-lg border border-outline p-lg flex items-center justify-between gap-md shadow-sm hover:border-secondary transition-colors duration-state-change"
            >
              <div className="flex items-center gap-md">
                <div className="w-12 h-12 rounded-md bg-surface-soft flex items-center justify-center text-primary">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-title text-title-md text-on-surface">Instagram</h3>
                  <span className="font-body text-body-sm text-on-surface-variant">Falling Leaf Official</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
                open_in_new
              </span>
            </a>

            {/* TikTok */}
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              className="bg-surface rounded-lg border border-outline p-lg flex items-center justify-between gap-md shadow-sm hover:border-secondary transition-colors duration-state-change"
            >
              <div className="flex items-center gap-md">
                <div className="w-12 h-12 rounded-md bg-surface-soft flex items-center justify-center text-primary">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16 4c.6 1.8 2 3.1 3.8 3.5V10c-1.5-.1-2.8-.6-3.8-1.4V15a5 5 0 1 1-4.3-4.9v2.8a2.2 2.2 0 1 0 1.5 2.1V4H16z" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-title text-title-md text-on-surface">TikTok</h3>
                  <span className="font-body text-body-sm text-on-surface-variant">Falling Leaf Official</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </section>
        </main>
      </div>

      <footer className="px-page-margin pt-lg">
        <Link
          to="/contact"
          className="w-full inline-flex items-center justify-center py-base px-xl rounded-xl bg-primary text-on-primary font-label text-label-lg hover:bg-deep-green transition-colors duration-state-change"
        >
          Follow Falling Leaf
        </Link>
      </footer>
    </MobileShell>
  )
}
