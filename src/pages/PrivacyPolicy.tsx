import React from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'

export const PrivacyPolicy: React.FC = () => {
  return (
    <MobileShell className="pb-xl">
      <header className="bg-primary text-on-primary px-page-margin py-base flex items-center justify-between">
        <Link
          to="/settings"
          aria-label="Back to App Information"
          className="w-9 h-9 rounded-full bg-deep-green flex items-center justify-center text-on-primary shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_back
          </span>
        </Link>
        <h1 className="font-headline text-headline-sm text-on-primary">Privacy Policy</h1>
        <span className="w-9 shrink-0" />
      </header>

      <main className="px-page-margin pt-lg">
        <article className="bg-surface rounded-lg border border-outline p-lg flex flex-col gap-lg shadow-sm">
          <div className="flex flex-col gap-xs">
            <h2 className="font-headline text-headline-md text-on-surface">Falling Leaf Privacy Policy</h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Official legal policy content from Falling Leaf will be published here prior to app release.
            </p>
          </div>

          <section className="flex flex-col gap-xs">
            <h3 className="font-title text-title-md text-on-surface">1. Estimate &amp; Contact Information</h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Information submitted through the Residential Estimate, Commercial Estimate, or Contact Us forms is
              intended solely to help Falling Leaf review your project request.
            </p>
          </section>

          <section className="flex flex-col gap-xs">
            <h3 className="font-title text-title-md text-on-surface">2. Project Photos</h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Yard and property photos attached during an estimate request are used to evaluate project scope. Full data
              retention terms require official company legal text.
            </p>
          </section>

          <section className="flex flex-col gap-xs">
            <h3 className="font-title text-title-md text-on-surface">3. Questions &amp; Inquiries</h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              For questions regarding privacy or your submitted information, contact Falling Leaf at{' '}
              {BUSINESS_INFO.phone} or {BUSINESS_INFO.email}.
            </p>
          </section>
        </article>
      </main>
    </MobileShell>
  )
}
