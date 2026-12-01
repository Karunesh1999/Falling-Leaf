import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export const BottomNav: React.FC = () => {
  const { pathname } = useLocation()

  const isHome = pathname === '/home' || pathname === '/about'
  const isServices = pathname.startsWith('/services')
  const isWork = pathname.startsWith('/work') || pathname.startsWith('/projects')
  const isContact =
    pathname === '/contact' ||
    pathname === '/faq' ||
    pathname === '/social' ||
    pathname === '/business-info'
  const isEstimate = pathname.startsWith('/estimate')

  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed bottom-0 inset-x-0 w-full max-w-[430px] mx-auto bg-surface border-t border-outline px-sm py-sm z-50"
    >
      <div className="grid grid-cols-5 items-center gap-xs">
        <Link
          to="/home"
          aria-current={isHome ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-xs py-xs transition-colors duration-state-change ${
            isHome ? 'text-primary' : 'text-secondary-text hover:text-primary'
          }`}
        >
          {isHome ? (
            <span className="px-md py-xs rounded-full bg-light-sage flex items-center justify-center">
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                home
              </span>
            </span>
          ) : (
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              home
            </span>
          )}
          <span className="font-label text-label-sm">Home</span>
        </Link>

        <Link
          to="/services"
          aria-current={isServices ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-xs py-xs transition-colors duration-state-change ${
            isServices ? 'text-primary' : 'text-secondary-text hover:text-primary'
          }`}
        >
          {isServices ? (
            <span className="px-md py-xs rounded-full bg-light-sage flex items-center justify-center">
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                yard
              </span>
            </span>
          ) : (
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              yard
            </span>
          )}
          <span className="font-label text-label-sm">Services</span>
        </Link>

        <Link
          to="/work"
          aria-current={isWork ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-xs py-xs transition-colors duration-state-change ${
            isWork ? 'text-primary' : 'text-secondary-text hover:text-primary'
          }`}
        >
          {isWork ? (
            <span className="px-md py-xs rounded-full bg-light-sage flex items-center justify-center">
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                photo_library
              </span>
            </span>
          ) : (
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              photo_library
            </span>
          )}
          <span className="font-label text-label-sm">Our Work</span>
        </Link>

        <Link
          to="/contact"
          aria-current={isContact ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-xs py-xs transition-colors duration-state-change ${
            isContact ? 'text-primary' : 'text-secondary-text hover:text-primary'
          }`}
        >
          {isContact ? (
            <span className="px-md py-xs rounded-full bg-light-sage flex items-center justify-center">
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                call
              </span>
            </span>
          ) : (
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              call
            </span>
          )}
          <span className="font-label text-label-sm">Contact</span>
        </Link>

        <Link
          to="/estimate/residential"
          aria-current={isEstimate ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-xs py-xs transition-colors duration-state-change ${
            isEstimate ? 'text-primary' : 'text-secondary-text hover:text-primary'
          }`}
        >
          {isEstimate ? (
            <span className="px-md py-xs rounded-full bg-light-sage flex items-center justify-center">
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                request_quote
              </span>
            </span>
          ) : (
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              request_quote
            </span>
          )}
          <span className="font-label text-label-sm">Estimate</span>
        </Link>
      </div>
    </nav>
  )
}
