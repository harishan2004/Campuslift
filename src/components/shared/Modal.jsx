import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import IconButton from './IconButton'

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

// Accessible modal dialog: focus moves in, Tab is trapped, Escape and backdrop close it,
// focus returns to the element that opened it, and the page behind does not scroll.
export default function Modal({ open, onClose, title, footer, children, width }) {
  const titleId = useId()
  const dialogRef = useRef(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    if (!open) return undefined

    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Focus the first control inside the body, otherwise the dialog itself.
    const body = dialogRef.current?.querySelector('.cl-modal__body')
    const first = body?.querySelector(FOCUSABLE) || dialogRef.current
    first?.focus()

    // Escape must still close the dialog when the focused control was removed
    // (focus falls back to <body>), so listen on the document as well.
    const onDocKey = (event) => {
      if (event.key === 'Escape' && !dialogRef.current?.contains(document.activeElement)) {
        onCloseRef.current()
      }
    }
    document.addEventListener('keydown', onDocKey)

    return () => {
      document.removeEventListener('keydown', onDocKey)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [open])

  if (!open) return null

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
      return
    }

    if (event.key !== 'Tab') return
    const focusable = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE))
    if (focusable.length === 0) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return createPortal(
    <div
      className="cl-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        className="cl-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        style={width ? { width: `min(${width}px, 100%)` } : undefined}
        onKeyDown={handleKeyDown}
      >
        <div className="cl-modal__header">
          <h2 id={titleId} className="cl-modal__title">
            {title}
          </h2>
          <IconButton icon="x" label="Close dialog" onClick={onClose} />
        </div>
        <div className="cl-modal__body">{children}</div>
        {footer && <div className="cl-modal__footer">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
