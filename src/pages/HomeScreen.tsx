import React from 'react'
import { Link } from 'react-router-dom'
import { IMAGES, BUSINESS_INFO } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'
import { BottomNav } from '../components/BottomNav'

export const HomeScreen: React.FC = () => {
  return (
    <MobileShell className="pb-24">
      {/* Top Header */}
      <header className="bg-primary text-on-primary px-page-margin pt-lg pb-base flex items-center justify-between">
        <div className="flex items-center gap-md">
          <div className="w-10 h-10 rounded-full bg-deep-green border border-secondary flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-light-sage" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path
                d="M38 10C22 10 10 22 10 38c0 1.5.2 2.8.5 3.5.7.3 2 .5 3.5.5 16 0 28-12 28-28 0-1.5-.2-2.8-.5-3.5-.7-.3-2-.5-3.5-.5z"
                fill="currentColor"
                fillOpacity="0.25"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <path d="M14 34C20 26 27 20 35 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-on-primary">Falling Leaf</span>
          </div>
        </div>
        <div className="flex items-center gap-sm">
          <Link
            to="/search"
            aria-label="Search"
            className="w-9 h-9 rounded-full bg-deep-green flex items-center justify-center text-on-primary hover:bg-secondary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              search
            </span>
          </Link>
          <Link
            to="/notifications"
            aria-label="Notifications"
            className="w-9 h-9 rounded-full bg-deep-green flex items-center justify-center text-on-primary hover:bg-secondary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              notifications
            </span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative">
        <div className="h-[290px] w-full overflow-hidden rounded-b-xl relative">
          <img
            src={IMAGES.homeHero}
            alt="Luxury residential property with manicured green lawn and stone walkway"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-green/90 via-deep-green/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-page-margin flex flex-col gap-sm">
            <span className="inline-flex items-center self-start gap-xs px-md py-xs rounded-full bg-light-sage text-on-light-sage font-label text-label-sm">
              <span className="material-symbols-outlined text-[14px] text-primary" aria-hidden="true">
                verified
              </span>
              25+ Years Experience
            </span>
            <h1 className="font-headline text-headline-lg text-on-primary text-balance">Commercial &amp; Residential</h1>
            <p className="font-body text-body-md text-light-sage">Transforming Outdoor Spaces</p>
            <div className="flex items-center justify-between pt-xs">
              <Link
                to="/estimate/residential"
                className="inline-flex items-center gap-sm px-lg py-md rounded-xl bg-primary border border-secondary text-on-primary font-label hover:bg-deep-green transition-colors duration-state-change"
              >
                <span className="font-label text-label-lg">Request Free Estimate</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <div className="flex items-center gap-xs" aria-label="Carousel indicators">
                <span className="w-4 h-1.5 rounded-full bg-on-primary" />
                <span className="w-1.5 h-1.5 rounded-full bg-light-sage/60" />
                <span className="w-1.5 h-1.5 rounded-full bg-light-sage/60" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex flex-col gap-section pt-xl">
        {/* Our Specialties (Horizontal Scroll) */}
        <section className="flex flex-col gap-md">
          <div className="px-page-margin flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">Our Specialties</h2>
            <Link to="/services" className="font-label text-label-md text-primary">
              View all
            </Link>
          </div>
          <div className="flex gap-md overflow-x-auto px-page-margin pb-xs no-scrollbar">
            <Link
              to="/services/landscape-design"
              className="w-44 shrink-0 bg-surface rounded-lg border border-outline overflow-hidden shadow-sm hover:border-secondary transition-colors duration-state-change"
            >
              <img
                src={IMAGES.landscapeDesign}
                alt="Landscape design and installation"
                className="w-full h-28 object-cover"
              />
              <div className="p-md flex items-center justify-between">
                <span className="font-title text-title-md text-on-surface">Landscape</span>
                <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
            </Link>
            <Link
              to="/services/hardscape-design"
              className="w-44 shrink-0 bg-surface rounded-lg border border-outline overflow-hidden shadow-sm hover:border-secondary transition-colors duration-state-change"
            >
              <img src={IMAGES.hardscape} alt="Custom stone patio hardscape" className="w-full h-28 object-cover" />
              <div className="p-md flex items-center justify-between">
                <span className="font-title text-title-md text-on-surface">Hardscape</span>
                <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
            </Link>
            <Link
              to="/services/outdoor-uplighting"
              className="w-44 shrink-0 bg-surface rounded-lg border border-outline overflow-hidden shadow-sm hover:border-secondary transition-colors duration-state-change"
            >
              <img src={IMAGES.uplighting} alt="Evening architectural uplighting" className="w-full h-28 object-cover" />
              <div className="p-md flex items-center justify-between">
                <span className="font-title text-title-md text-on-surface">Uplighting</span>
                <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* About Falling Leaf */}
        <section className="px-page-margin">
          <Link
            to="/about"
            className="block bg-surface rounded-lg border border-outline p-lg shadow-sm hover:border-secondary transition-colors duration-state-change"
          >
            <div className="flex items-start justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-secondary">About Falling Leaf</span>
                <h2 className="font-headline text-headline-sm text-on-surface">25+ Years of Outdoor Craft</h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Experienced and creative landscape professionals serving residential and commercial properties.
                </p>
              </div>
              <span className="material-symbols-outlined text-[22px] text-primary shrink-0" aria-hidden="true">
                chevron_right
              </span>
            </div>
          </Link>
        </section>

        {/* Why Choose Us */}
        <section className="px-page-margin flex flex-col gap-md">
          <h2 className="font-headline text-headline-md text-on-surface">Why Choose Us</h2>
          <div className="grid grid-cols-2 gap-md">
            <div className="bg-surface-soft rounded-md border border-outline p-base flex flex-col gap-xs">
              <span className="material-symbols-outlined text-[24px] text-primary" aria-hidden="true">
                workspace_premium
              </span>
              <h3 className="font-title text-title-md text-on-surface">25+ Years</h3>
              <p className="font-body text-body-sm text-on-surface-variant">Proven residential &amp; commercial expertise.</p>
            </div>
            <div className="bg-surface-soft rounded-md border border-outline p-base flex flex-col gap-xs">
              <span className="material-symbols-outlined text-[24px] text-primary" aria-hidden="true">
                design_services
              </span>
              <h3 className="font-title text-title-md text-on-surface">Full Service</h3>
              <p className="font-body text-body-sm text-on-surface-variant">Design, installation, hardscape &amp; lighting.</p>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="px-page-margin flex flex-col gap-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">Featured Projects</h2>
            <Link to="/work" className="font-label text-label-md text-primary">
              Our Work
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-md">
            <Link
              to="/projects/stone-patio-retreat"
              className="bg-surface rounded-lg border border-outline overflow-hidden shadow-sm hover:border-secondary transition-colors duration-state-change"
            >
              <img src={IMAGES.stonePatio} alt="Sample stone patio project" className="w-full h-36 object-cover" />
              <div className="p-md flex flex-col gap-xs">
                <span className="font-label text-label-sm text-secondary">Hardscape</span>
                <span className="font-title text-title-md text-on-surface">Stone Patio Retreat</span>
              </div>
            </Link>
            <Link
              to="/projects/evening-oak-canopy"
              className="bg-surface rounded-lg border border-outline overflow-hidden shadow-sm hover:border-secondary transition-colors duration-state-change"
            >
              <img src={IMAGES.eveningOak} alt="Sample evening uplighting project" className="w-full h-36 object-cover" />
              <div className="p-md flex flex-col gap-xs">
                <span className="font-label text-label-sm text-secondary">Uplighting</span>
                <span className="font-title text-title-md text-on-surface">Evening Oak Canopy</span>
              </div>
            </Link>
          </div>
        </section>

        {/* Residential & Commercial Solutions */}
        <section className="px-page-margin flex flex-col gap-md">
          <h2 className="font-headline text-headline-md text-on-surface">Property Solutions</h2>
          <div className="flex flex-col gap-md">
            <Link
              to="/estimate/residential"
              className="bg-surface rounded-lg border border-outline p-base flex items-center gap-base hover:border-secondary transition-colors duration-state-change"
            >
              <img
                src={IMAGES.residential}
                alt="Residential landscaping"
                className="w-16 h-16 rounded-md object-cover shrink-0"
              />
              <div className="flex-1 flex flex-col gap-xs">
                <h3 className="font-title text-title-md text-on-surface">Residential Properties</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Lawns, patios, plantings &amp; yard lighting
                </p>
              </div>
              <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
                chevron_right
              </span>
            </Link>
            <Link
              to="/estimate/commercial"
              className="bg-surface rounded-lg border border-outline p-base flex items-center gap-base hover:border-secondary transition-colors duration-state-change"
            >
              <img
                src={IMAGES.commercial}
                alt="Commercial property landscaping"
                className="w-16 h-16 rounded-md object-cover shrink-0"
              />
              <div className="flex-1 flex flex-col gap-xs">
                <h3 className="font-title text-title-md text-on-surface">Commercial Properties</h3>
                <p className="font-body text-body-sm text-on-surface-variant text-balance">
                  Office parks, entrances &amp; grounds care
                </p>
              </div>
              <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
                chevron_right
              </span>
            </Link>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="px-page-margin">
          <div className="bg-primary text-on-primary rounded-lg p-lg flex flex-col gap-md">
            <div className="flex flex-col gap-xs">
              <h2 className="font-headline text-headline-md text-on-primary">Have a Project in Mind?</h2>
              <p className="font-body text-body-md text-light-sage">
                Call {BUSINESS_INFO.phone} or request a free estimate online.
              </p>
            </div>
            <div className="flex items-center gap-md">
              <Link
                to="/estimate/residential"
                className="flex-1 inline-flex items-center justify-center py-md px-base rounded-xl bg-surface text-primary font-label text-label-lg"
              >
                Free Estimate
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center py-md px-lg rounded-xl bg-accent text-on-accent font-label text-label-lg"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </MobileShell>
  )
}
