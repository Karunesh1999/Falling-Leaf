import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { PROJECTS } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'
import { BottomNav } from '../components/BottomNav'

const WORK_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'landscape', label: 'Landscape' },
  { id: 'hardscape', label: 'Hardscape' },
  { id: 'uplighting', label: 'Uplighting' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
]

export const OurWork: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState('all')
  const [query, setQuery] = useState('')

  const filtered = PROJECTS.filter((proj) => {
    const matchCat = selectedCat === 'all' || proj.filterTags.includes(selectedCat)
    const q = query.trim().toLowerCase()
    const matchText =
      !q ||
      proj.title.toLowerCase().includes(q) ||
      proj.category.toLowerCase().includes(q) ||
      proj.description.toLowerCase().includes(q)
    return matchCat && matchText
  })

  const leftCol = filtered.filter((_, idx) => idx % 2 === 0)
  const rightCol = filtered.filter((_, idx) => idx % 2 === 1)

  return (
    <MobileShell className="pb-24">
      {/* Header */}
      <header className="bg-primary text-on-primary px-page-margin pt-lg pb-lg flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-headline-lg text-on-primary">Our Work</h1>
          <span className="px-md py-xs rounded-full bg-deep-green border border-secondary font-label text-label-sm text-light-sage">
            Portfolio
          </span>
        </div>
        {/* Search Field */}
        <label className="relative flex items-center">
          <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-secondary-text absolute left-base">
            search
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search patios, lighting, lawns..."
            className="w-full rounded-xl bg-surface border-0 pl-11 pr-base py-md text-body-md text-on-surface placeholder:text-secondary-text focus:ring-2 focus:ring-light-sage outline-none"
          />
        </label>
      </header>

      <main className="flex flex-col gap-lg pt-lg">
        {/* Category Filters */}
        <div className="flex items-center gap-sm overflow-x-auto px-page-margin pb-xs no-scrollbar">
          {WORK_FILTERS.map((cat) => (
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

        {/* Two-Column Masonry-Style Grid */}
        {filtered.length > 0 ? (
          <section className="px-page-margin grid grid-cols-2 gap-md items-start">
            <div className="flex flex-col gap-md">
              {leftCol.map((proj, idx) => (
                <Link
                  key={proj.id}
                  to={`/projects/${proj.slug}`}
                  className="bg-surface rounded-lg border border-outline overflow-hidden shadow-sm hover:border-secondary transition-colors duration-state-change block"
                >
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className={`w-full object-cover ${idx === 0 ? 'h-52' : idx === 1 ? 'h-36' : 'h-44'}`}
                  />
                  <div className="p-md flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-secondary">{proj.category}</span>
                    <h2 className="font-title text-title-md text-on-surface">{proj.title}</h2>
                  </div>
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-md">
              {rightCol.map((proj, idx) => (
                <Link
                  key={proj.id}
                  to={`/projects/${proj.slug}`}
                  className="bg-surface rounded-lg border border-outline overflow-hidden shadow-sm hover:border-secondary transition-colors duration-state-change block"
                >
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className={`w-full object-cover ${idx === 0 ? 'h-40' : idx === 1 ? 'h-56' : 'h-36'}`}
                  />
                  <div className="p-md flex flex-col gap-xs">
                    <span className="font-label text-label-sm text-secondary">{proj.category}</span>
                    <h2 className="font-title text-title-md text-on-surface">{proj.title}</h2>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : (
          <div className="px-page-margin">
            <div className="bg-surface rounded-lg border border-outline p-xl text-center flex flex-col gap-sm">
              <span className="material-symbols-outlined text-[32px] text-secondary-text mx-auto" aria-hidden="true">
                search_off
              </span>
              <p className="font-body text-body-md text-on-surface-variant">No projects match your filter.</p>
            </div>
          </div>
        )}
      </main>

      <BottomNav />
    </MobileShell>
  )
}
