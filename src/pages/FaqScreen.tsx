import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FAQS } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'

export const FaqScreen: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <MobileShell className="pb-xl">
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
        <h1 className="font-headline text-headline-sm text-on-primary">Frequently Asked Questions</h1>
        <span className="w-9" />
      </header>

      <main className="px-page-margin pt-lg flex flex-col gap-lg">
        {/* Accordion Group */}
        <div className="flex flex-col gap-md">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div key={idx} className="bg-surface rounded-md border border-outline p-base">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-md text-left"
                >
                  <span className="font-title text-title-md text-on-surface">{item.question}</span>
                  <span
                    className={`material-symbols-outlined text-[20px] text-primary transition-transform duration-surface-enter shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div className="pt-md mt-md border-t border-outline">
                    <p className="font-body text-body-md text-on-surface-variant">{item.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <Link
          to="/contact"
          className="w-full inline-flex items-center justify-center py-md px-xl rounded-xl bg-primary text-on-primary font-label text-label-lg hover:bg-deep-green transition-colors duration-state-change"
        >
          Ask Our Team
        </Link>
      </main>
    </MobileShell>
  )
}
