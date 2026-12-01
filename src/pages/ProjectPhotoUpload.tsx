import React, { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { IMAGES } from '../data/fallingLeafData'
import { MobileShell } from '../components/MobileShell'

interface PhotoItem {
  id: string
  src: string
  name: string
}

export const ProjectPhotoUpload: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [photos, setPhotos] = useState<PhotoItem[]>([
    { id: '1', src: IMAGES.yardUpload1, name: 'Backyard_01.jpg' },
    { id: '2', src: IMAGES.yardUpload2, name: 'Front_Yard.jpg' },
  ])

  const addSamplePhoto = () => {
    setPhotos((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        src: IMAGES.yardUpload1,
        name: `Yard_Photo_${prev.length + 1}.jpg`,
      },
    ])
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return
    const nextPhotos: PhotoItem[] = Array.from(files).map((file, idx) => ({
      id: `${Date.now()}-${idx}`,
      src: URL.createObjectURL(file),
      name: file.name,
    }))
    setPhotos((prev) => [...prev, ...nextPhotos])
    e.target.value = ''
  }

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <MobileShell className="justify-between pb-xl">
      <div>
        {/* Header */}
        <header className="bg-primary text-on-primary px-page-margin py-base flex items-center justify-between">
          <Link
            to="/estimate/residential"
            aria-label="Back to Estimate Form"
            className="w-9 h-9 rounded-full bg-deep-green flex items-center justify-center text-on-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <h1 className="font-headline text-headline-sm text-on-primary">Project Photos</h1>
          <span className="w-9" />
        </header>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFileChange}
        />

        <main className="px-page-margin pt-lg flex flex-col gap-lg">
          {/* Intro */}
          <section className="flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg text-on-surface">Share Your Project Photos</h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Upload pictures of your yard or property to help us understand your project requirements.
            </p>
          </section>

          {/* Upload Actions */}
          <section className="grid grid-cols-2 gap-md">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="bg-surface rounded-lg border border-outline p-base flex flex-col items-center justify-center gap-sm hover:bg-surface-soft transition-colors duration-state-change"
            >
              <span className="w-11 h-11 rounded-full bg-surface-soft text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  photo_library
                </span>
              </span>
              <span className="font-label text-label-md text-on-surface">Upload from Gallery</span>
            </button>

            <button
              type="button"
              onClick={addSamplePhoto}
              className="bg-surface rounded-lg border border-outline p-base flex flex-col items-center justify-center gap-sm hover:bg-surface-soft transition-colors duration-state-change"
            >
              <span className="w-11 h-11 rounded-full bg-surface-soft text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  photo_camera
                </span>
              </span>
              <span className="font-label text-label-md text-on-surface">Take a Photo</span>
            </button>
          </section>

          {/* Upload Progress State */}
          <section className="bg-surface-soft rounded-md border border-outline p-md flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                  cloud_upload
                </span>
                <span className="font-label text-label-md text-on-surface">
                  {photos.length} {photos.length === 1 ? 'photo' : 'photos'} ready
                </span>
              </div>
              <span className="font-label text-label-sm text-secondary">100%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-light-sage overflow-hidden">
              <div className="w-full h-full bg-primary rounded-full" />
            </div>
          </section>

          {/* Image Preview Cards */}
          <section className="flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h3 className="font-title text-title-md text-on-surface">Selected Photos</h3>
              <button
                type="button"
                onClick={addSamplePhoto}
                className="font-label text-label-md text-primary inline-flex items-center gap-xs"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  add
                </span>
                Add more photos
              </button>
            </div>

            <div className="grid grid-cols-2 gap-md">
              {photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  className="relative bg-surface rounded-lg border border-outline overflow-hidden shadow-sm"
                >
                  <img src={photo.src} alt={photo.name} className="w-full h-32 object-cover" />
                  <button
                    type="button"
                    onClick={() => removePhoto(photo.id)}
                    aria-label={`Remove photo ${idx + 1}`}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-accent text-on-accent flex items-center justify-center shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      close
                    </span>
                  </button>
                  <div className="p-sm flex items-center justify-between gap-xs">
                    <span className="font-body text-body-sm text-on-surface-variant truncate">{photo.name}</span>
                    <span className="material-symbols-outlined text-[16px] text-success shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Bottom CTA */}
      <footer className="px-page-margin pt-lg">
        <Link
          to="/estimate/success"
          className="w-full inline-flex items-center justify-center gap-sm py-base px-xl rounded-xl bg-primary text-on-primary font-label hover:bg-deep-green transition-colors duration-state-change"
        >
          <span className="font-label text-label-lg">Continue</span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
      </footer>
    </MobileShell>
  )
}
