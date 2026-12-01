import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { SERVICES } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'
import { BottomNav } from '../components/BottomNav'

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'landscape', label: 'Landscape' },
  { id: 'hardscape', label: 'Hardscape' },
  { id: 'uplighting', label: 'Uplighting' },
  { id: 'maintenance', label: 'Maintenance' },
  { id: 'design', label: 'Design & Installation' },
]

export const OurServices: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState('all')
  const [query, setQuery] = useState('')

  const filtered = SERVICES.filter((svc) => {
    const matchCat = selectedCat === 'all' || svc.categories.includes(selectedCat)
    const q = query.trim().toLowerCase()
    const matchQuery =
      !q || svc.title.toLowerCase().includes(q) || svc.shortDesc.toLowerCase().includes(q)
    return matchCat && matchQuery
  })

  return (
    <MobileShell className="pb-24">
      {/* Header */}
      <header className="bg-primary text-on-primary px-page-margin pt-lg pb-lg flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-headline-lg text-on-primary">Our Services</h1>
          <Link
            to="/estimate/residential"
            className="px-md py-xs rounded-full bg-deep-green border border-secondary font-label text-label-md text-light-sage"
          >
            Free Estimate
          </Link>
        </div>
        {/* Search Bar */}
        <label className="relative flex items-center">
          <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-secondary-text absolute left-base">
            search
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search landscaping, patios, lighting..."
            className="w-full rounded-xl bg-surface border-0 pl-11 pr-base py-md text-body-md text-on-surface placeholder:text-secondary-text focus:ring-2 focus:ring-light-sage outline-none"
          />
        </label>
      </header>

      <main className="flex flex-col gap-lg pt-lg">
        {/* Category Filters */}
        <div className="flex items-center gap-sm overflow-x-auto px-page-margin pb-xs no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={
                selectedCat === cat.id
                  ? 'px-base py-sm rounded-full bg-primary text-on-primary font-label text-label-md whitespace-nowrap transition-colors duration-state-change'
                  : 'px-base py-sm rounded-full bg-surface text-on-surface border border-outline font-label text-label-md whitespace-nowrap hover:bg-surface-soft transition-colors duration-state-change'
              }
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Service Cards */}
        <section className="px-page-margin flex flex-col gap-base">
          {filtered.map((svc) => (
            <Link
              key={svc.id}
              to={`/services/${svc.slug}`}
              className="bg-surface rounded-lg border border-outline overflow-hidden shadow-sm hover:border-secondary transition-colors duration-state-change block"
            >
              <img src={svc.image} alt={svc.title} className="w-full h-44 object-cover" />
              <div className="p-base flex items-center justify-between gap-md">
                <div className="flex flex-col gap-xs">
                  <h2 className="font-title text-title-md text-on-surface">{svc.title}</h2>
                  <p className="font-body text-body-md text-on-surface-variant">{svc.shortDesc}</p>
                </div>
                <span className="w-9 h-9 rounded-full bg-surface-soft text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </div>
            </Link>
          ))}

          {filtered.length === 0 && (
            <div className="bg-surface rounded-lg border border-outline p-xl text-center flex flex-col gap-sm">
              <span className="material-symbols-outlined text-[32px] text-secondary-text mx-auto" aria-hidden="true">
                search_off
              </span>
              <p className="font-body text-body-md text-on-surface-variant">No services match your search.</p>
            </div>
          )}
        </section>
      </main>

      <BottomNav />
    </MobileShell>
  )
}
