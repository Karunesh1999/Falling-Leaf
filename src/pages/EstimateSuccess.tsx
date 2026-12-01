import React from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'

export const EstimateSuccess: React.FC = () => {
  return (
    <MobileShell className="px-page-margin py-2xl items-center justify-between text-center">
      <div className="h-8" />

      <section className="flex flex-col items-center gap-lg">
        <div className="w-24 h-24 rounded-full bg-light-sage border border-outline flex items-center justify-center">
          <span
            className="material-symbols-outlined text-[52px] text-primary"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            check_circle
          </span>
        </div>

        <div className="flex flex-col gap-sm">
          <h1 className="font-headline text-headline-lg text-on-surface text-balance">
            Request Submitted Successfully!
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-[300px] text-pretty">
            Thank you for contacting Falling Leaf. Our team will review your project details.
          </p>
        </div>

        <div className="w-full bg-surface rounded-lg border border-outline p-base flex flex-col gap-xs text-left">
          <span className="font-label text-label-md text-secondary">Need to reach us directly?</span>
          <p className="font-body text-body-md text-on-surface">Phone: {BUSINESS_INFO.phone}</p>
          <p className="font-body text-body-md text-on-surface">Email: {BUSINESS_INFO.email}</p>
        </div>
      </section>

      <footer className="w-full flex flex-col gap-md">
        <Link
          to="/home"
          className="w-full inline-flex items-center justify-center py-base px-xl rounded-xl bg-primary text-on-primary font-label hover:bg-deep-green transition-colors duration-state-change"
        >
          <span className="font-label text-label-lg">Back to Home</span>
        </Link>
        <Link
          to="/contact"
          className="w-full inline-flex items-center justify-center py-base px-xl rounded-xl bg-surface text-primary border border-outline font-label hover:bg-surface-soft transition-colors duration-state-change"
        >
          <span className="font-label text-label-lg">Contact Us</span>
        </Link>
      </footer>
    </MobileShell>
  )
}
