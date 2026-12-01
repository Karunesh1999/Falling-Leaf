import React from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'

export const TermsScreen: React.FC = () => {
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
        <h1 className="font-headline text-headline-sm text-on-primary">Terms &amp; Conditions</h1>
        <span className="w-9 shrink-0" />
      </header>

      <main className="px-page-margin pt-lg">
        <article className="bg-surface rounded-lg border border-outline p-lg flex flex-col gap-lg shadow-sm">
          <div className="flex flex-col gap-xs">
            <h2 className="font-headline text-headline-md text-on-surface">Falling Leaf Terms &amp; Conditions</h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Official service terms from Falling Leaf will be published here prior to app release.
            </p>
          </div>

          <section className="flex flex-col gap-xs">
            <h3 className="font-title text-title-md text-on-surface">1. Estimate Requests</h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Submitting a residential or commercial estimate request does not constitute a binding service contract.
              Project scope, scheduling, and pricing require confirmation from {BUSINESS_INFO.name}.
            </p>
          </section>

          <section className="flex flex-col gap-xs">
            <h3 className="font-title text-title-md text-on-surface">2. Contact</h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              For questions regarding service terms, call {BUSINESS_INFO.phone} or email {BUSINESS_INFO.email}.
            </p>
          </section>
        </article>
      </main>
    </MobileShell>
  )
}
