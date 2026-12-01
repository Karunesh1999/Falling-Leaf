import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MobileShell } from '../components/MobileShell'
import { BottomNav } from '../components/BottomNav'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'

const COMMERCIAL_SERVICES = [
  'Commercial Maintenance',
  'Landscape Installation',
  'Hardscape & Walkways',
  'Outdoor Uplighting',
]

export const CommercialEstimate: React.FC = () => {
  const navigate = useNavigate()
  const [selectedServices, setSelectedServices] = useState<string[]>(['Commercial Maintenance'])
  const [fullName, setFullName] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [zip, setZip] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [description, setDescription] = useState('')
  const [measurements, setMeasurements] = useState('')
  const [showError, setShowError] = useState(false)

  const toggleService = (svc: string) => {
    setSelectedServices((prev) => (prev.includes(svc) ? prev.filter((item) => item !== svc) : [...prev, svc]))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (
      !fullName.trim() ||
      !companyName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !address.trim() ||
      !zip.trim() ||
      !propertyType
    ) {
      setShowError(true)
      return
    }
    setShowError(false)
    navigate('/estimate/success')
  }

  return (
    <MobileShell className="pb-24">
      {/* Header */}
      <header className="bg-deep-green text-on-deep-green px-page-margin pt-lg pb-lg flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-headline-lg text-on-deep-green">Free Estimate</h1>
          <span className="font-label text-label-md text-light-sage">Commercial Services</span>
        </div>
        {/* Segmented Selector */}
        <div className="bg-primary p-xs rounded-xl grid grid-cols-2 gap-xs" role="tablist" aria-label="Property type">
          <Link
            to="/estimate/residential"
            aria-selected="false"
            className="py-sm rounded-lg text-light-sage text-center font-label text-label-lg hover:text-on-primary"
          >
            Residential
          </Link>
          <Link
            to="/estimate/commercial"
            aria-selected="true"
            className="py-sm rounded-lg bg-surface text-primary text-center font-label text-label-lg"
          >
            Commercial
          </Link>
        </div>
      </header>

      <main className="px-page-margin pt-lg">
        <form onSubmit={handleSubmit} className="flex flex-col gap-base" noValidate>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">Full Name *</span>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Contact person full name"
              className="w-full rounded bg-surface border border-outline px-base py-md text-body-md text-on-surface placeholder:text-secondary-text focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">Company Name *</span>
            <input
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Business or organization name"
              className="w-full rounded bg-surface border border-outline px-base py-md text-body-md text-on-surface placeholder:text-secondary-text focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">Phone Number *</span>
            <input
              type="tel"
              required
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(703) 555-0199"
              className="w-full rounded bg-surface border border-outline px-base py-md text-body-md text-on-surface placeholder:text-secondary-text focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">Email Address *</span>
            <input
              type="email"
              required
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="contact@company.com"
              className="w-full rounded bg-surface border border-outline px-base py-md text-body-md text-on-surface placeholder:text-secondary-text focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </label>

          <div className="grid grid-cols-3 gap-md">
            <label className="col-span-2 flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">Property Address *</span>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Commercial site address"
                className="w-full rounded bg-surface border border-outline px-base py-md text-body-md text-on-surface placeholder:text-secondary-text focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            </label>
            <label className="col-span-1 flex flex-col gap-xs">
              <span className="font-label text-label-md text-on-surface">ZIP Code *</span>
              <input
                type="text"
                required
                inputMode="numeric"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                placeholder="22030"
                className="w-full rounded bg-surface border border-outline px-base py-md text-body-md text-on-surface placeholder:text-secondary-text focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            </label>
          </div>

          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">Property Type *</span>
            <Select value={propertyType} onValueChange={setPropertyType}>
              <SelectTrigger aria-label="Property Type">
                <SelectValue placeholder="Select property type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="office">Office Park / Corporate Campus</SelectItem>
                <SelectItem value="retail">Retail / Shopping Center</SelectItem>
                <SelectItem value="hoa">HOA / Multi-Family Community</SelectItem>
                <SelectItem value="institutional">Institutional / Other Commercial</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-sm pt-xs">
            <span className="font-label text-label-md text-on-surface">Select Required Services</span>
            <div className="flex flex-wrap gap-sm">
              {COMMERCIAL_SERVICES.map((svc) => {
                const pressed = selectedServices.includes(svc)
                return (
                  <button
                    key={svc}
                    type="button"
                    onClick={() => toggleService(svc)}
                    aria-pressed={pressed}
                    className={
                      pressed
                        ? 'px-md py-sm rounded-full bg-primary text-on-primary font-label text-label-md transition-colors duration-state-change'
                        : 'px-md py-sm rounded-full bg-surface text-on-surface border border-outline font-label text-label-md hover:bg-surface-soft transition-colors duration-state-change'
                    }
                  >
                    {svc}
                  </button>
                )
              })}
            </div>
          </div>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">Project Description</span>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Outline grounds scope, entrance improvements, or maintenance schedule needs..."
              className="w-full rounded bg-surface border border-outline px-base py-md text-body-md text-on-surface placeholder:text-secondary-text focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">Property Measurements (optional)</span>
            <input
              type="text"
              value={measurements}
              onChange={(e) => setMeasurements(e.target.value)}
              placeholder="e.g., Approx. acreage or bed square footage"
              className="w-full rounded bg-surface border border-outline px-base py-md text-body-md text-on-surface placeholder:text-secondary-text focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            />
          </label>

          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">Upload Property Photos (optional)</span>
            <Link
              to="/estimate/photos"
              className="bg-surface-soft rounded-md border border-dashed border-secondary p-base flex items-center justify-between hover:bg-light-sage transition-colors duration-state-change"
            >
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-[24px] text-primary" aria-hidden="true">
                  add_a_photo
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-on-surface">Add Site Photos</span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Attach images of your commercial property
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
                chevron_right
              </span>
            </Link>
          </div>

          {showError && (
            <p className="font-body text-body-sm text-error" role="alert">
              Please complete all required fields marked with *.
            </p>
          )}

          <button
            type="submit"
            className="w-full mt-sm inline-flex items-center justify-center gap-sm py-base px-xl rounded-xl bg-primary text-on-primary font-label hover:bg-deep-green transition-colors duration-state-change"
          >
            <span className="font-label text-label-lg">Submit Estimate Request</span>
          </button>
        </form>
      </main>

      <BottomNav />
    </MobileShell>
  )
}
