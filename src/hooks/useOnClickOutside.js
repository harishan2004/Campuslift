import { useEffect } from 'react'

// Calls `handler` when a pointer press lands outside `ref` (only while `active`).
export default function useOnClickOutside(ref, handler, active = true) {
  useEffect(() => {
    if (!active) return undefined

    function onPointerDown(event) {
      if (ref.current && !ref.current.contains(event.target)) handler(event)
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [ref, handler, active])
}
