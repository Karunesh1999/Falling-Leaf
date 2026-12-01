import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'
import { BottomNav } from '../components/BottomNav'

export const ContactUs: React.FC = () => {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !contact.trim() || !message.trim()) return
    setSent(true)
  }

  return (
    <MobileShell className="pb-24">
      {/* Header */}
      <header className="bg-primary text-on-primary px-page-margin pt-lg pb-xl flex flex-col gap-xs rounded-b-xl">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-headline-lg text-on-primary">Get in Touch!</h1>
          <Link
            to="/faq"
            className="px-md py-xs rounded-full bg-deep-green border border-secondary font-label text-label-md text-light-sage"
          >
            FAQ
          </Link>
        </div>
        <p className="font-body text-body-md text-light-sage">
          If you have questions or special requests, just drop us a line.
        </p>
      </header>

      <main className="px-page-margin pt-lg flex flex-col gap-lg">
        {/* Quick Contact Actions */}
        <section className="grid grid-cols-2 gap-md">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="bg-primary text-on-primary rounded-lg p-base flex flex-col gap-sm hover:bg-deep-green transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[24px] text-light-sage" aria-hidden="true">
              call
            </span>
            <div className="flex flex-col">
              <span className="font-label text-label-lg">Call Now</span>
              <span className="font-body text-body-sm text-light-sage">{BUSINESS_INFO.phone}</span>
            </div>
          </a>

          <a
            href={BUSINESS_INFO.emailHref}
            className="bg-surface text-on-surface rounded-lg border border-outline p-base flex flex-col gap-sm hover:bg-surface-soft transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[24px] text-primary" aria-hidden="true">
              mail
            </span>
            <div className="flex flex-col">
              <span className="font-label text-label-lg text-on-surface">Email Us</span>
              <span className="font-body text-body-sm text-on-surface-variant truncate">{BUSINESS_INFO.email}</span>
            </div>
          </a>
        </section>

        {/* Enquiry Form */}
        <section className="bg-surface rounded-lg border border-outline p-lg flex flex-col gap-base">
          <h2 className="font-headline text-headline-sm text-on-surface">Send an Enquiry</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-md">
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">Your Name</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full rounded bg-background border border-outline px-base py-md text-body-md text-on-surface placeholder:text-secondary-text focus:border-primary focus-visible:ring-2 focus-visible:ring-primary outline-none"
              />
            </label>
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">Email or Phone</span>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="How should we reach you?"
                className="w-full rounded bg-background border border-outline px-base py-md text-body-md text-on-surface placeholder:text-secondary-text focus:border-primary focus-visible:ring-2 focus-visible:ring-primary outline-none"
              />
            </label>
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">Message</span>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can our team help?"
                className="w-full rounded bg-background border border-outline px-base py-md text-body-md text-on-surface placeholder:text-secondary-text focus:border-primary focus-visible:ring-2 focus-visible:ring-primary outline-none"
              />
            </label>
            {sent && (
              <p className="font-body text-body-sm text-success">
                Message ready! Our team can also be reached at {BUSINESS_INFO.phone}.
              </p>
            )}
            <button
              type="submit"
              className="w-full py-md px-xl rounded-xl bg-primary text-on-primary font-label text-label-lg hover:bg-deep-green transition-colors duration-state-change"
            >
              Send Message
            </button>
          </form>
        </section>

        {/* Social Links & More */}
        <section className="bg-surface-soft rounded-lg border border-outline p-base flex items-center justify-between">
          <div className="flex flex-col gap-xs">
            <span className="font-title text-title-md text-on-surface">Follow Falling Leaf</span>
            <span className="font-body text-body-sm text-on-surface-variant">Facebook, Instagram &amp; TikTok</span>
          </div>
          <Link
            to="/social"
            className="px-base py-sm rounded-xl bg-surface border border-outline font-label text-label-md text-primary hover:bg-light-sage transition-colors duration-state-change"
          >
            Connect
          </Link>
        </section>

        <Link
          to="/business-info"
          className="bg-surface rounded-lg border border-outline p-base flex items-center justify-between hover:border-secondary transition-colors duration-state-change"
        >
          <span className="font-title text-title-md text-on-surface">Business Information</span>
          <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
            chevron_right
          </span>
        </Link>
      </main>

      <BottomNav />
    </MobileShell>
  )
}
