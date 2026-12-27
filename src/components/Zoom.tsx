import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CloseIcon } from './Icons'

const EASE = [0.22, 1, 0.36, 1] as const

interface ZoomProps {
  src: string
  alt: string
  /** The size of the picture file, so the page keeps room for it while it loads. */
  width: number
  height: number
  crop?: string
  className?: string
}

/** A screenshot in a window. It lifts under the pointer, and a click opens it full size.
    `crop` is an aspect ratio class: the page shows the top of the picture in that shape, and the click shows all of it. */
export function Zoom({ src, alt, width, height, crop = '', className = '' }: ZoomProps) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const button = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  // A real modal dialog, so the browser keeps the keyboard inside it.
  useEffect(() => {
    if (!open) return
    dialog.current?.showModal()
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = overflow
    }
  }, [open])

  return (
    <>
      <motion.button
        ref={button}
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
          width={width}
          height={height}
          loading="lazy"
          className={`block w-full ${crop ? 'h-full object-cover object-top' : 'h-auto'}`}
        />
      </motion.button>
      {createPortal(
        <AnimatePresence onExitComplete={() => button.current?.focus({ preventScroll: true })}>
          {open && (
            <motion.dialog
              key="zoom"
              ref={dialog}
              className="fixed inset-0 m-0 grid h-dvh max-h-none w-full max-w-none cursor-zoom-out place-items-center bg-[light-dark(rgb(40_12_22/0.6),rgb(18_3_9/0.8))] p-4 [--focus:#fff] backdrop:bg-transparent sm:p-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              onCancel={(event) => {
                event.preventDefault()
                setOpen(false)
              }}
              onClose={() => setOpen(false)}
              aria-label={alt}
            >
              <motion.img
                layoutId={id}
                src={src}
                alt={alt}
                width={width}
                height={height}
                className="h-auto max-h-[90dvh] w-auto max-w-[min(1400px,92vw)] rounded-[20px] shadow-float"
                transition={{ duration: 0.4, ease: EASE }}
              />
              <button
                type="button"
                aria-label="Close picture"
                className="absolute top-3 right-3 grid size-12 place-items-center rounded-full bg-cloth text-white transition-colors duration-150 hover:bg-cloth-deep"
              >
                <CloseIcon />
              </button>
            </motion.dialog>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
