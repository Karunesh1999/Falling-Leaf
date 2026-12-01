import React from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'

export const BusinessInfo: React.FC = () => {
  return (
    <MobileShell className="pb-xl">
      <header className="bg-primary text-on-primary px-page-margin py-base flex items-center justify-between">
        <Link
          to="/contact"
          aria-label="Back to Contact"
          className="w-9 h-9 rounded-full bg-deep-green flex items-center justify-center text-on-primary shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_back
          </span>
        </Link>
        <h1 className="font-headline text-headline-sm text-on-primary">Business Information</h1>
        <span className="w-9 shrink-0" />
      </header>

      <main className="px-page-margin pt-lg flex flex-col gap-base">
        {/* Brand Overview Card */}
        <section className="bg-surface rounded-lg border border-outline p-lg flex flex-col gap-md shadow-sm">
          <div className="flex items-center gap-md">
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
              <p className="font-body text-body-sm text-on-surface-variant">Residential &amp; Commercial Landscaping</p>
            </div>
          </div>

          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Falling Leaf offers over 25 years of expertise and experience in residential and commercial landscape
            maintenance, design, hardscape installation, and outdoor uplighting.
          </p>
        </section>

        {/* Contact Details Card */}
        <section className="bg-surface rounded-lg border border-outline divide-y divide-outline shadow-sm">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="p-base flex items-center justify-between gap-md hover:bg-surface-soft transition-colors duration-state-change"
          >
            <div className="flex items-center gap-md min-w-0">
              <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
                call
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-secondary-text">Phone</span>
                <span className="font-body text-body-md text-on-surface truncate">{BUSINESS_INFO.phone}</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[20px] text-secondary-text shrink-0" aria-hidden="true">
              chevron_right
            </span>
          </a>

          <a
            href={BUSINESS_INFO.emailHref}
            className="p-base flex items-center justify-between gap-md hover:bg-surface-soft transition-colors duration-state-change"
          >
            <div className="flex items-center gap-md min-w-0">
              <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
                mail
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-secondary-text">Email</span>
                <span className="font-body text-body-md text-on-surface truncate">{BUSINESS_INFO.email}</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[20px] text-secondary-text shrink-0" aria-hidden="true">
              chevron_right
            </span>
          </a>

          <div className="p-base flex items-center justify-between gap-md">
            <div className="flex items-center gap-md min-w-0">
              <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
                language
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-secondary-text">Official Website</span>
                <span className="font-body text-body-md text-on-surface truncate">fallingleafva.info</span>
              </div>
            </div>
          </div>
        </section>

        {/* Social Media Banner */}
        <section className="bg-surface-soft rounded-lg border border-outline p-base flex items-center justify-between gap-md">
          <div className="flex flex-col gap-xs min-w-0">
            <span className="font-title text-title-md text-on-surface">Social Media</span>
            <span className="font-body text-body-sm text-on-surface-variant">Facebook, Instagram &amp; TikTok</span>
          </div>
          <Link
            to="/social"
            className="px-base py-sm rounded-full bg-primary text-on-primary font-label text-label-md whitespace-nowrap hover:bg-deep-green transition-colors duration-state-change shrink-0"
          >
            View Channels
          </Link>
        </section>

        <Link
          to="/estimate/residential"
          className="w-full inline-flex items-center justify-center py-base px-xl rounded-xl bg-primary text-on-primary font-label text-label-lg hover:bg-deep-green transition-colors duration-state-change"
        >
          Request Free Estimate
        </Link>
      </main>
    </MobileShell>
  )
}
