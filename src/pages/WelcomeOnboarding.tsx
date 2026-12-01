import React from 'react'
import { useNavigate } from 'react-router-dom'
import { IMAGES } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'

export const WelcomeOnboarding: React.FC = () => {
  const navigate = useNavigate()

  return (
    <MobileShell className="h-screen relative overflow-hidden bg-background">
      {/* Full-Screen Image */}
      <img
        src={IMAGES.welcomeSlide1}
        alt="Landscaped residential property with striped green lawn"
        className="w-full h-full object-cover"
      />

      {/* Subtle bottom gradient for button legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 via-black/20 to-transparent pointer-events-none"
      />

      {/* Next Button Overlaid Inside Image */}
      <div className="absolute inset-x-0 bottom-0 px-page-margin pb-xl z-10">
        <button
          type="button"
          onClick={() => navigate('/home')}
          className="w-full inline-flex items-center justify-center gap-sm px-xl py-base rounded-xl bg-primary text-on-primary font-label shadow-lg hover:bg-deep-green transition-colors duration-state-change"
        >
          <span className="font-label text-label-lg">Next</span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>
    </MobileShell>
  )
}
