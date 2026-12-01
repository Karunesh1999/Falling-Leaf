import React from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'

export const SettingsScreen: React.FC = () => {
  return (
    <MobileShell className="justify-between pb-xl">
      <div>
        <header className="bg-primary text-on-primary px-page-margin py-base flex items-center justify-between">
          <Link
            to="/about"
            aria-label="Back to About Us"
            className="w-9 h-9 rounded-full bg-deep-green flex items-center justify-center text-on-primary shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <h1 className="font-headline text-headline-sm text-on-primary">App Information</h1>
          <span className="w-9 shrink-0" />
        </header>

        <main className="px-page-margin pt-lg flex flex-col gap-lg">
          {/* Brand Summary Card */}
          <section className="bg-surface rounded-lg border border-outline p-lg flex items-center gap-md shadow-sm">
            <div className="w-12 h-12 rounded-full bg-primary text-light-sage flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-light-sage" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <path
                  d="M38 10C22 10 10 22 10 38c0 1.5.2 2.8.5 3.5.7.3 2 .5 3.5.5 16 0 28-12 28-28 0-1.5-.2-2.8-.5-3.5-.7-.3-2-.5-3.5-.5z"
                  fill="currentColor"
                  fillOpacity="0.22"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <path d="M14 34C20 26 27 20 35 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="min-w-0">
              <h2 className="font-headline text-headline-md text-on-surface">{BUSINESS_INFO.name}</h2>
              <p className="font-body text-body-sm text-on-surface-variant">{BUSINESS_INFO.tagline}</p>
            </div>
          </section>

          {/* Menu List Card */}
          <section className="bg-surface rounded-lg border border-outline divide-y divide-outline shadow-sm">
            <Link
              to="/about"
              className="p-base flex items-center justify-between gap-md hover:bg-surface-soft transition-colors duration-state-change"
            >
              <div className="flex items-center gap-md min-w-0">
                <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
                  info
                </span>
                <span className="font-title text-title-md text-on-surface truncate">About Falling Leaf</span>
              </div>
              <span className="material-symbols-outlined text-[20px] text-secondary-text shrink-0" aria-hidden="true">
                chevron_right
              </span>
            </Link>

            <Link
              to="/contact"
              className="p-base flex items-center justify-between gap-md hover:bg-surface-soft transition-colors duration-state-change"
            >
              <div className="flex items-center gap-md min-w-0">
                <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
                  support_agent
                </span>
                <span className="font-title text-title-md text-on-surface truncate">Contact Support</span>
              </div>
              <span className="material-symbols-outlined text-[20px] text-secondary-text shrink-0" aria-hidden="true">
                chevron_right
              </span>
            </Link>

            <Link
              to="/privacy-policy"
              className="p-base flex items-center justify-between gap-md hover:bg-surface-soft transition-colors duration-state-change"
            >
              <div className="flex items-center gap-md min-w-0">
                <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
                  shield
                </span>
                <span className="font-title text-title-md text-on-surface truncate">Privacy Policy</span>
              </div>
              <span className="material-symbols-outlined text-[20px] text-secondary-text shrink-0" aria-hidden="true">
                chevron_right
              </span>
            </Link>

            <Link
              to="/terms"
              className="p-base flex items-center justify-between gap-md hover:bg-surface-soft transition-colors duration-state-change"
            >
              <div className="flex items-center gap-md min-w-0">
                <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
                  description
                </span>
                <span className="font-title text-title-md text-on-surface truncate">Terms &amp; Conditions</span>
              </div>
              <span className="material-symbols-outlined text-[20px] text-secondary-text shrink-0" aria-hidden="true">
                chevron_right
              </span>
            </Link>

            <div className="p-base flex items-center justify-between gap-md">
              <div className="flex items-center gap-md min-w-0">
                <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
                  smartphone
                </span>
                <span className="font-title text-title-md text-on-surface truncate">App Version</span>
              </div>
              <span className="font-body text-body-md text-secondary-text shrink-0">1.0.0</span>
            </div>
          </section>
        </main>
      </div>

      <footer className="px-page-margin pt-lg">
        <Link
          to="/home"
          className="w-full inline-flex items-center justify-center py-base px-xl rounded-xl bg-primary text-on-primary font-label text-label-lg hover:bg-deep-green transition-colors duration-state-change"
        >
          Back to Home
        </Link>
      </footer>
    </MobileShell>
  )
}
