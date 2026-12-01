import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate('/welcome', { replace: true })
    }, 3000)

    return () => window.clearTimeout(timer)
  }, [navigate])

  return (
    <main className="min-h-screen w-full max-w-[430px] mx-auto bg-primary text-on-primary relative overflow-hidden flex flex-col items-center justify-between px-xl py-2xl">
      {/* Subtle leaf-inspired decorative background treatment */}
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-secondary opacity-25 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-deep-green opacity-60 pointer-events-none"
      />
      <svg
        aria-hidden="true"
        className="absolute top-12 right-6 w-28 h-28 text-secondary opacity-20 pointer-events-none"
        viewBox="0 0 120 120"
        fill="currentColor"
      >
        <path d="M98 18C54 18 22 48 22 92c0 4 0 8 1 10 2 1 6 1 10 1 44 0 74-32 74-76 0-4 0-7-1-9-2 0-5 0-8 0zM42 82c12-16 28-30 46-42-14 16-28 32-38 48l-8-6z" />
      </svg>

      <div className="w-full h-8" />

      {/* Centered Brand Composition */}
      <section className="relative z-10 flex flex-col items-center text-center gap-lg">
        <div className="w-24 h-24 rounded-xl bg-deep-green border border-secondary flex items-center justify-center shadow-lg">
          <svg className="w-12 h-12 text-light-sage" viewBox="0 0 48 48" fill="none" aria-label="Falling Leaf Logo">
            <path
              d="M38 10C22 10 10 22 10 38c0 1.5.2 2.8.5 3.5.7.3 2 .5 3.5.5 16 0 28-12 28-28 0-1.5-.2-2.8-.5-3.5-.7-.3-2-.5-3.5-.5z"
              fill="currentColor"
              fillOpacity="0.22"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M14 34C20 26 27 20 35 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M22 26V19M27 22H33" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>

        <div className="flex flex-col items-center gap-sm">
          <h1 className="font-display text-display-lg-mobile text-on-primary tracking-tight">Falling Leaf</h1>
          <p className="font-body text-body-md text-light-sage max-w-[260px] text-pretty">
            Landscape Maintenance, Design &amp; Installation
          </p>
        </div>
      </section>

      {/* Bottom Loading Dots */}
      <footer className="relative z-10 w-full flex flex-col items-center pb-md">
        <div className="flex items-center gap-sm text-light-sage" aria-label="Loading">
          <span className="w-2 h-2 rounded-full bg-light-sage animate-pulse" />
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
        </div>
      </footer>
    </main>
  )
}
