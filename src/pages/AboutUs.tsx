import React from 'react'
import { Link } from 'react-router-dom'
import { IMAGES } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'
import { BottomNav } from '../components/BottomNav'

export const AboutUs: React.FC = () => {
  return (
    <MobileShell className="pb-24">
      {/* Contextual Header */}
      <header className="bg-primary text-on-primary px-page-margin py-base flex items-center justify-between">
        <Link
          to="/home"
          aria-label="Back to Home"
          className="w-9 h-9 rounded-full bg-deep-green flex items-center justify-center text-on-primary"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            arrow_back
          </span>
        </Link>
        <h1 className="font-headline text-headline-sm text-on-primary">About Us</h1>
        <Link
          to="/settings"
          aria-label="App Settings"
          className="w-9 h-9 rounded-full bg-deep-green flex items-center justify-center text-on-primary"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            info
          </span>
        </Link>
      </header>

      <main className="flex flex-col gap-xl pb-xl">
        {/* Hero Image */}
        <section className="relative">
          <div className="h-56 w-full overflow-hidden rounded-b-xl relative">
            <img
              src={IMAGES.residential}
              alt="Professional residential landscaping project"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-green/80 to-transparent" />
            <div className="absolute bottom-base left-page-margin right-page-margin">
              <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-light-sage text-on-light-sage font-label text-label-sm">
                25+ Years of Expertise
              </span>
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className="px-page-margin flex flex-col gap-md">
          <h2 className="font-headline text-headline-lg text-on-surface text-balance">
            Experienced and Creative Landscape Professionals
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Falling Leaf offers over 25 years of expertise and experience in residential and commercial landscape
            services.
          </p>
        </section>

        {/* Specializations */}
        <section className="px-page-margin flex flex-col gap-md">
          <h3 className="font-headline text-headline-md text-on-surface">Our Core Specializations</h3>
          <div className="flex flex-col gap-md">
            <div className="bg-surface rounded-lg border border-outline p-base flex items-start gap-md">
              <div className="w-10 h-10 rounded-md bg-surface-soft flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  yard
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <h4 className="font-title text-title-md text-on-surface">Landscape</h4>
                <p className="font-body text-body-md text-on-surface-variant">
                  Thoughtful design, seasonal plantings, and ongoing grounds maintenance.
                </p>
              </div>
            </div>

            <div className="bg-surface rounded-lg border border-outline p-base flex items-start gap-md">
              <div className="w-10 h-10 rounded-md bg-surface-soft flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  foundation
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <h4 className="font-title text-title-md text-on-surface">Hardscape</h4>
                <p className="font-body text-body-md text-on-surface-variant">
                  Stone patios, walkways, and structural retaining walls built for lasting appeal.
                </p>
              </div>
            </div>

            <div className="bg-surface rounded-lg border border-outline p-base flex items-start gap-md">
              <div className="w-10 h-10 rounded-md bg-surface-soft flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  lightbulb
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <h4 className="font-title text-title-md text-on-surface">Uplighting</h4>
                <p className="font-body text-body-md text-on-surface-variant">
                  Architectural outdoor lighting that highlights trees, paths, and property facades.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Approach */}
        <section className="px-page-margin flex flex-col gap-md">
          <article className="bg-surface-soft rounded-lg border border-outline p-lg flex flex-col gap-sm">
            <h3 className="font-headline text-headline-sm text-on-surface">Our Approach</h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Every property is unique. We combine practical field experience with creative planning to build and
              maintain outdoor spaces that fit each home or commercial site.
            </p>
          </article>

          <article className="bg-surface rounded-lg border border-outline p-lg flex flex-col gap-sm">
            <h3 className="font-headline text-headline-sm text-on-surface">Residential &amp; Commercial Expertise</h3>
            <p className="font-body text-body-md text-on-surface-variant">
              From private backyard retreats to commercial property entrances, our team delivers dependable care and
              clean craftsmanship.
            </p>
          </article>
        </section>

        {/* CTA */}
        <section className="px-page-margin">
          <Link
            to="/work"
            className="w-full inline-flex items-center justify-center gap-sm px-xl py-base rounded-xl bg-primary text-on-primary font-label hover:bg-deep-green transition-colors duration-state-change"
          >
            <span className="font-label text-label-lg">Explore Our Work</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </section>
      </main>

      <BottomNav />
    </MobileShell>
  )
}
