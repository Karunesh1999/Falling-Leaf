import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { SERVICES, PROJECTS } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'

const RECENT_SEARCHES = ['Stone Patio', 'Uplighting']
const POPULAR_CATEGORIES = ['Landscape', 'Hardscape', 'Maintenance', 'Commercial']

export const SearchScreen: React.FC = () => {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()

  const combinedItems = [
    ...SERVICES.map((s) => ({
      id: `svc-${s.id}`,
      to: `/services/${s.slug}`,
      tag: 'Service',
      title: s.title,
      image: s.image,
      searchText: `${s.title} ${s.shortDesc} ${s.badge}`.toLowerCase(),
    })),
    ...PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      to: `/projects/${p.slug}`,
      tag: `Portfolio • ${p.category}`,
      title: `${p.title} (Sample)`,
      image: p.image,
      searchText: `${p.title} ${p.category} ${p.description}`.toLowerCase(),
    })),
  ]

  const filtered = q
    ? combinedItems.filter((item) => item.searchText.includes(q))
    : [combinedItems[0], combinedItems[6], combinedItems[3]]

  return (
    <MobileShell className="pb-xl">
      <header className="bg-primary text-on-primary px-page-margin py-base flex items-center gap-md">
        <Link
          to="/home"
          aria-label="Back to Home"
          className="w-9 h-9 rounded-full bg-deep-green flex items-center justify-center text-on-primary shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_back
          </span>
        </Link>
        <label className="relative flex-1 flex items-center min-w-0">
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-[20px] text-secondary-text absolute left-md"
          >
            search
          </span>
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, projects..."
            className="w-full rounded-full bg-surface border-0 pl-10 pr-base py-sm text-body-md text-on-surface placeholder:text-secondary-text focus:ring-2 focus:ring-light-sage outline-none"
          />
        </label>
      </header>

      <main className="px-page-margin pt-lg flex flex-col gap-lg">
        {/* Recent Searches */}
        <section className="flex flex-col gap-sm">
          <h2 className="font-headline text-headline-sm text-on-surface">Recent Searches</h2>
          <div className="flex flex-wrap gap-sm">
            {RECENT_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-soft border border-outline font-label text-label-md text-on-surface hover:bg-light-sage transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px] text-secondary-text" aria-hidden="true">
                  history
                </span>
                {term}
              </button>
            ))}
          </div>
        </section>

        {/* Popular Categories */}
        <section className="flex flex-col gap-sm">
          <h2 className="font-headline text-headline-sm text-on-surface">Popular Categories</h2>
          <div className="flex flex-wrap gap-sm">
            {POPULAR_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setQuery(cat)}
                className="px-base py-xs rounded-full bg-surface border border-outline font-label text-label-md text-on-surface hover:bg-surface-soft transition-colors duration-state-change"
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Services & Portfolio */}
        <section className="flex flex-col gap-md">
          <h2 className="font-headline text-headline-sm text-on-surface">Services &amp; Portfolio</h2>
          <div className="flex flex-col gap-md">
            {filtered.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className="bg-surface rounded-lg border border-outline p-md flex items-center justify-between gap-md shadow-sm hover:border-secondary transition-colors duration-state-change"
              >
                <div className="flex items-center gap-md min-w-0">
                  <img src={item.image} alt={item.title} className="w-16 h-14 rounded-md object-cover shrink-0" />
                  <div className="flex flex-col gap-xs min-w-0">
                    <span className="font-label text-label-sm text-secondary truncate">{item.tag}</span>
                    <span className="font-title text-title-md text-on-surface leading-snug">{item.title}</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
                  chevron_right
                </span>
              </Link>
            ))}

            {filtered.length === 0 && (
              <div className="bg-surface rounded-lg border border-outline p-xl text-center flex flex-col gap-sm">
                <span className="material-symbols-outlined text-[32px] text-secondary-text mx-auto" aria-hidden="true">
                  search_off
                </span>
                <p className="font-body text-body-md text-on-surface-variant">
                  No matching services or portfolio items found.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </MobileShell>
  )
}
