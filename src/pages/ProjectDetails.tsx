import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { PROJECTS } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'

export const ProjectDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const idx = PROJECTS.findIndex((p) => p.slug === slug)
  const currentIdx = idx >= 0 ? idx : 0
  const project = PROJECTS[currentIdx]
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length]

  return (
    <MobileShell className="pb-xl">
      {/* Cover Photo */}
      <section className="relative">
        <div className="h-72 w-full overflow-hidden rounded-b-xl relative">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-green/75 via-transparent to-deep-green/35" />
          <div className="absolute top-0 inset-x-0 px-page-margin pt-lg flex items-center justify-between">
            <Link
              to="/work"
              aria-label="Back to Our Work"
              className="w-10 h-10 rounded-full bg-surface text-on-surface flex items-center justify-center shadow-sm"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_back
              </span>
            </Link>
            <span className="px-md py-xs rounded-full bg-light-sage text-on-light-sage font-label text-label-sm">
              Sample Project Showcase
            </span>
          </div>
        </div>
      </section>

      <main className="px-page-margin pt-lg flex flex-col gap-xl">
        {/* Title & Summary */}
        <section className="flex flex-col gap-xs">
          <span className="font-label text-label-md text-secondary">{project.subtitle}</span>
          <h1 className="font-headline text-headline-lg text-on-surface">{project.title} (Sample)</h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">{project.description}</p>
        </section>

        {/* Project Gallery */}
        <section className="flex flex-col gap-md">
          <h2 className="font-headline text-headline-sm text-on-surface">Project Gallery</h2>
          <div className="grid grid-cols-3 gap-sm">
            {project.gallery.map((imgUrl, i) => (
              <div key={i} className="rounded-md overflow-hidden border border-outline bg-surface">
                <img src={imgUrl} alt={`${project.title} detail ${i + 1}`} className="w-full h-24 object-cover" />
              </div>
            ))}
          </div>
        </section>

        {/* Related Services */}
        <section className="flex flex-col gap-sm">
          <h2 className="font-headline text-headline-sm text-on-surface">Related Services</h2>
          <div className="flex flex-wrap gap-sm">
            {project.relatedServices.map((svcName) => (
              <Link
                key={svcName}
                to="/services"
                className="px-md py-xs rounded-full bg-surface-soft border border-outline font-label text-label-md text-primary hover:bg-light-sage transition-colors duration-state-change"
              >
                {svcName}
              </Link>
            ))}
          </div>
        </section>

        {/* Next / Previous Navigation */}
        <section className="grid grid-cols-2 gap-md">
          <Link
            to={`/projects/${prevProject.slug}`}
            className="bg-surface rounded-xl border border-outline py-md px-base flex items-center justify-center gap-xs font-label text-label-md text-on-surface hover:bg-surface-soft transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            Previous Project
          </Link>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="bg-surface rounded-xl border border-outline py-md px-base flex items-center justify-center gap-xs font-label text-label-md text-on-surface hover:bg-surface-soft transition-colors duration-state-change"
          >
            Next Project
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </section>

        {/* CTA */}
        <section className="bg-surface-soft rounded-lg border border-outline p-lg flex flex-col gap-md">
          <div className="flex flex-col gap-xs">
            <h2 className="font-headline text-headline-sm text-on-surface">Interested in a Similar Project?</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Share your yard details and photos with our team for a free estimate.
            </p>
          </div>
          <Link
            to="/estimate/residential"
            className="w-full inline-flex items-center justify-center py-md px-xl rounded-xl bg-primary text-on-primary font-label text-label-lg hover:bg-deep-green transition-colors duration-state-change"
          >
            Request an Estimate
          </Link>
        </section>
      </main>
    </MobileShell>
  )
}
