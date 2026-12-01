import React from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'

const CHANNELS = [
  {
    id: 'estimates',
    icon: 'description',
    title: 'Estimate Request Updates',
    body: 'No estimate alerts yet.',
  },
  {
    id: 'announcements',
    icon: 'campaign',
    title: 'Company Announcements',
    body: 'No seasonal announcements at this time.',
  },
  {
    id: 'messages',
    icon: 'chat',
    title: 'New Messages',
    body: `No new messages. Contact us anytime at ${BUSINESS_INFO.phone}.`,
  },
]

export const NotificationsScreen: React.FC = () => {
  return (
    <MobileShell className="pb-xl">
      <header className="bg-primary text-on-primary px-page-margin py-base flex items-center justify-between">
        <Link
          to="/home"
          aria-label="Back to Home"
          className="w-9 h-9 rounded-full bg-deep-green flex items-center justify-center text-on-primary shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_back
          </span>
        </Link>
        <h1 className="font-headline text-headline-sm text-on-primary">Notifications</h1>
        <span className="w-9 shrink-0" />
      </header>

      <main className="px-page-margin pt-lg flex flex-col gap-lg">
        {/* Preview Banner */}
        <section className="bg-surface-soft rounded-lg border border-outline p-base flex items-start gap-md">
          <span className="material-symbols-outlined text-[22px] text-primary shrink-0 mt-0.5" aria-hidden="true">
            info
          </span>
          <div className="flex flex-col gap-xs">
            <h2 className="font-title text-title-md text-on-surface">Notification Center Preview</h2>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Push notifications and live updates are planned for a future release. Currently, our team follows up
              directly by phone or email.
            </p>
          </div>
        </section>

        {/* Planned Update Channels */}
        <section className="flex flex-col gap-md">
          <h2 className="font-label text-label-md text-secondary-text">Planned Update Channels</h2>
          <div className="flex flex-col gap-md">
            {CHANNELS.map((item) => (
              <div
                key={item.id}
                className="bg-surface rounded-lg border border-outline p-base flex items-start gap-md shadow-sm"
              >
                <div className="w-10 h-10 rounded-full bg-surface-soft text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <div className="flex-1 flex flex-col gap-xs min-w-0">
                  <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Link
          to="/contact"
          className="w-full inline-flex items-center justify-center py-base px-xl rounded-xl bg-primary text-on-primary font-label text-label-lg hover:bg-deep-green transition-colors duration-state-change"
        >
          Contact Falling Leaf
        </Link>
      </main>
    </MobileShell>
  )
}
