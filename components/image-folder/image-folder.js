import Image from "next/image"
import { useState, useRef, useEffect, useLayoutEffect } from "react"
import { createPortal } from "react-dom"
import { gsap } from "gsap"
import "./image-folder.css"

const darkenColor = (hex, percent) => {
  let color = hex.startsWith("#") ? hex.slice(1) : hex
  if (color.length === 3) {
    color = color
      .split("")
      .map((c) => c + c)
      .join("")
  }
  const num = parseInt(color, 16)
  let r = (num >> 16) & 0xff
  let g = (num >> 8) & 0xff
  let b = num & 0xff
  r = Math.max(0, Math.min(255, Math.floor(r * (1 - percent))))
  g = Math.max(0, Math.min(255, Math.floor(g * (1 - percent))))
  b = Math.max(0, Math.min(255, Math.floor(b * (1 - percent))))
  return (
    "#" +
    ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()
  )
}

// Resting tilt per photo so the grid reads like prints laid on a table
const TILTS = [-2, 1.5, -1, 2, -1.5, 1]

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

// Offset that puts an element's center on the folder's center, shrunk to paper size
const toFolder = (el, folderRect) => {
  const rect = el.getBoundingClientRect()
  return {
    x: folderRect.left + folderRect.width / 2 - (rect.left + rect.width / 2),
    y: folderRect.top + folderRect.height / 2 - (rect.top + rect.height / 2),
    scale: (folderRect.width * 0.7) / rect.width,
  }
}

export const ImageFolder = ({
  color = "#5227FF",
  size = 1,
  items = [],
  className = "",
  title = "",
}) => {
  const photos = items.map((item) =>
    typeof item === "string" ? { src: item, alt: "" } : item,
  )
  const peeks = photos.slice(0, 3)

  const folderRef = useRef(null)
  const galleryRef = useRef(null)
  const closeRef = useRef(null)
  const animatingRef = useRef(false)

  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  const handleOpen = () => {
    if (open || animatingRef.current) return
    setOpen(true)
    setMounted(true)
  }

  const handleClose = () => {
    const gallery = galleryRef.current
    if (!gallery || animatingRef.current) return
    animatingRef.current = true
    gallery.classList.remove("is-settled")

    const finish = () => {
      animatingRef.current = false
      setMounted(false)
      setOpen(false)
      folderRef.current?.focus()
    }

    if (prefersReducedMotion()) {
      gsap.to(gallery, { opacity: 0, duration: 0.15, onComplete: finish })
      return
    }

    const folderRect = folderRef.current.getBoundingClientRect()
    const photoEls = gsap.utils.toArray(".gallery__photo", gallery)

    gsap
      .timeline({ onComplete: finish })
      .to(".gallery__header", { opacity: 0, y: -8, duration: 0.2 }, 0)
      .to(
        photoEls,
        {
          x: (i, el) => toFolder(el, folderRect).x,
          y: (i, el) => toFolder(el, folderRect).y,
          scale: (i, el) => toFolder(el, folderRect).scale,
          rotation: () => gsap.utils.random(-12, 12),
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
          stagger: { each: 0.04, from: "end" },
        },
        0,
      )
      .to(
        ".gallery__backdrop",
        { opacity: 0, duration: 0.3, ease: "power1.in" },
        0.15,
      )
  }

  // Fly the photos out of the folder into the grid
  useLayoutEffect(() => {
    const gallery = galleryRef.current
    if (!mounted || !gallery) return

    animatingRef.current = true
    const settle = () => {
      animatingRef.current = false
      gallery.classList.add("is-settled")
      closeRef.current?.focus()
    }

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.from(gallery, { opacity: 0, duration: 0.2, onComplete: settle })
        return
      }

      const folderRect = folderRef.current.getBoundingClientRect()
      const photoEls = gsap.utils.toArray(".gallery__photo")

      gsap
        .timeline({ onComplete: settle })
        .from(".gallery__backdrop", {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
        })
        .from(
          photoEls,
          {
            x: (i, el) => toFolder(el, folderRect).x,
            y: (i, el) => toFolder(el, folderRect).y,
            scale: (i, el) => toFolder(el, folderRect).scale,
            rotation: () => gsap.utils.random(-20, 20),
            duration: 0.55,
            ease: "back.out(1.3)",
            stagger: 0.06,
            // Hand the transform back to CSS so the resting tilt and hover work
            clearProps: "transform",
          },
          0.05,
        )
        .from(
          photoEls,
          { opacity: 0, duration: 0.15, stagger: 0.06, ease: "none" },
          0.05,
        )
        .from(
          ".gallery__header",
          { opacity: 0, y: -10, duration: 0.3, ease: "power2.out" },
          0.25,
        )
    }, gallery)

    return () => ctx.revert()
  }, [mounted])

  useEffect(() => {
    if (!mounted) return

    const { overflow } = document.body.style
    document.body.style.overflow = "hidden"

    const onKeyDown = (e) => {
      if (e.key === "Escape") handleClose()
      // The close button is the only focusable control, so keep focus on it
      if (e.key === "Tab") {
        e.preventDefault()
        closeRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener("keydown", onKeyDown)
    }
  })

  const folderStyle = {
    "--folder-color": color,
    "--folder-back-color": darkenColor(color, 0.08),
    "--paper-1": darkenColor("#ffffff", 0.1),
    "--paper-2": darkenColor("#ffffff", 0.05),
    "--paper-3": "#ffffff",
  }

  const folderClassName = `folder ${open ? "open" : ""}`.trim()

  return (
    <>
      <div style={{ transform: `scale(${size})` }} className={className}>
        <div
          ref={folderRef}
          className={folderClassName}
          style={folderStyle}
          role="button"
          tabIndex={0}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label={`Open ${title} photo gallery`}
          onClick={handleOpen}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              handleOpen()
            }
          }}
        >
          <div className="folder__back">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`paper paper-${i + 1}`}>
                {peeks[i] && (
                  <Image
                    src={peeks[i].src}
                    alt=""
                    fill
                    style={{ objectFit: "cover", borderRadius: "0.5rem" }}
                    sizes="100px"
                  />
                )}
              </div>
            ))}
            <div className="folder__front"></div>
            <div className="folder__front right">
              <div className="folder__title">{title}</div>
            </div>
          </div>
        </div>
      </div>

      {mounted &&
        createPortal(
          <div
            ref={galleryRef}
            className="gallery"
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            <div className="gallery__backdrop" onClick={handleClose} />
            <div className="gallery__content">
              <div className="gallery__header">
                <span className="gallery__title">{title}</span>
                <span className="gallery__count">{photos.length} photos</span>
                <button
                  ref={closeRef}
                  type="button"
                  className="gallery__close"
                  onClick={handleClose}
                  aria-label="Close gallery"
                >
                  {/* SVG instead of a × glyph, which sits off-center in most fonts */}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 3l10 10M13 3L3 13"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
              <div className="gallery__grid">
                {photos.map((photo, i) => (
                  <figure
                    key={photo.src}
                    className="gallery__photo"
                    style={{ "--tilt": `${TILTS[i % TILTS.length]}deg` }}
                  >
                    <div className="gallery__image">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 45vw, 300px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  </figure>
                ))}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
