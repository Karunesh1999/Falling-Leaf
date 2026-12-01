import React from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { IMAGES, SERVICES } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'

const TABS = [
  { slug: 'landscape-design', label: 'Landscape' },
  { slug: 'hardscape-design', label: 'Hardscape' },
  { slug: 'outdoor-uplighting', label: 'Uplighting' },
  { slug: 'landscape-maintenance', label: 'Maintenance' },
]

export const ServiceDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()

  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0]
  const relatedServices = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug))

  return (
    <MobileShell className="pb-24">
      {/* Hero Image with Back Button */}
      <section className="relative">
        <div className="h-64 w-full overflow-hidden rounded-b-xl relative">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-green/75 via-transparent to-deep-green/35" />
          <div className="absolute top-0 inset-x-0 px-page-margin pt-lg flex items-center justify-between">
            <Link
              to="/services"
              aria-label="Back to Services"
              className="w-10 h-10 rounded-full bg-surface text-on-surface flex items-center justify-center shadow-sm"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_back
              </span>
            </Link>
            <span className="px-md py-xs rounded-full bg-light-sage text-on-light-sage font-label text-label-md">
              {service.badge}
            </span>
          </div>
        </div>
      </section>

      {/* Reusable Service Type Switcher */}
      <div className="px-page-margin pt-base">
        <div className="flex items-center gap-sm overflow-x-auto pb-xs no-scrollbar" role="tablist" aria-label="Service category view">
          {TABS.map((tab) => {
            const active = service.slug === tab.slug
            return (
              <button
                key={tab.slug}
                type="button"
                onClick={() => navigate(`/services/${tab.slug}`)}
                className={
                  active
                    ? 'px-md py-xs rounded-full bg-primary text-on-primary font-label text-label-md whitespace-nowrap'
                    : 'px-md py-xs rounded-full bg-surface text-on-surface border border-outline font-label text-label-md whitespace-nowrap hover:bg-surface-soft'
                }
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      <main className="px-page-margin flex flex-col gap-xl pt-base">
        {/* Title & Description */}
        <section className="flex flex-col gap-sm">
          <h1 className="font-headline text-headline-lg text-on-surface text-balance">{service.title}</h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">{service.fullDesc}</p>
        </section>

        {/* Benefits */}
        <section className="bg-surface rounded-lg border border-outline p-lg flex flex-col gap-md">
          <h2 className="font-headline text-headline-sm text-on-surface">Key Benefits</h2>
          <ul className="flex flex-col gap-sm">
            {service.benefits.map((benefit, idx) => (
              <li key={idx} className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-[20px] text-primary shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <span className="font-body text-body-md text-on-surface-variant">{benefit}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Related Project Photographs */}
        <section className="flex flex-col gap-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-on-surface">Related Project Photos</h2>
            <Link to="/work" className="font-label text-label-md text-primary">
              See gallery
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-md">
            <Link to="/projects/courtyard-walkway" className="rounded-lg overflow-hidden border border-outline bg-surface">
              <img src={IMAGES.courtyard} alt="Sample courtyard landscaping project" className="w-full h-32 object-cover" />
            </Link>
            <Link to="/projects/estate-lawn-care" className="rounded-lg overflow-hidden border border-outline bg-surface">
              <img
                src={IMAGES.residential}
                alt="Sample residential lawn and garden project"
                className="w-full h-32 object-cover"
              />
            </Link>
          </div>
        </section>

        {/* Related Services */}
        <section className="flex flex-col gap-md">
          <h2 className="font-headline text-headline-sm text-on-surface">Related Services</h2>
          <div className="flex flex-col gap-sm">
            {relatedServices.map((rel) => (
              <Link
                key={rel.id}
                to={`/services/${rel.slug}`}
                className="bg-surface-soft rounded-md border border-outline p-base flex items-center justify-between hover:bg-light-sage transition-colors duration-state-change"
              >
                <span className="font-title text-title-md text-on-surface">{rel.title}</span>
                <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
                  chevron_right
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 inset-x-0 w-full max-w-[430px] mx-auto bg-surface border-t border-outline px-page-margin py-md z-50">
        <Link
          to="/estimate/residential"
          className="w-full inline-flex items-center justify-center gap-sm py-md px-xl rounded-xl bg-primary text-on-primary font-label hover:bg-deep-green transition-colors duration-state-change"
        >
          <span className="font-label text-label-lg">Request Free Estimate</span>
        </Link>
      </div>
    </MobileShell>
  )
}
