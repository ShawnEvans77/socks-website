import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'

const EASE = [0.22, 1, 0.36, 1] as const

/** A screenshot in a window. It lifts under the pointer, and a click opens it full size.
    `crop` is an aspect ratio class: the page shows the top of the picture in that shape, and the click shows all of it. */
export function Zoom({ src, alt, crop = '', className = '' }: { src: string; alt: string; crop?: string; className?: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()

  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    addEventListener('keydown', close)
    return () => {
      document.documentElement.style.overflow = overflow
      removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Show bigger: ${alt}`}
        className={`group block w-full cursor-zoom-in overflow-hidden rounded-[20px] border-2 border-line bg-card shadow-float ${crop} ${className}`}
        whileHover={{ y: -6, scale: 1.015 }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.25, ease: EASE }}
      >
        <motion.img
          layoutId={id}
          src={src}
          alt={alt}
          loading="lazy"
          className={`block w-full ${crop ? 'h-full object-cover object-top' : ''}`}
        />
      </motion.button>
      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              key="zoom"
              className="fixed inset-0 z-50 grid cursor-zoom-out place-items-center bg-[light-dark(rgb(40_12_22/0.6),rgb(18_3_9/0.8))] p-4 sm:p-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              role="dialog"
              aria-modal="true"
              aria-label={alt}
            >
              <motion.img
                layoutId={id}
                src={src}
                alt={alt}
                className="max-h-[90dvh] w-auto max-w-[min(1400px,92vw)] rounded-[20px] shadow-float"
                transition={{ duration: 0.4, ease: EASE }}
              />
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
