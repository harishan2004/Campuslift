import { useCallback, useEffect, useState } from 'react'
import Icon from './Icon'

// Small confirmation message. Used to tell people that a demo action happened
// (and that it is not saved anywhere).
//
//   const { toast, showToast } = useToast()
//   showToast('Post shared (demo)')
//   return <>{...}{toast}</>
export function useToast(duration = 2800) {
  const [message, setMessage] = useState('')

  const showToast = useCallback((text) => setMessage(text), [])

  useEffect(() => {
    if (!message) return undefined
    const timer = setTimeout(() => setMessage(''), duration)
    return () => clearTimeout(timer)
  }, [message, duration])

  const toast = message ? (
    <div className="cl-toast" role="status" aria-live="polite">
      <Icon name="check" size={16} />
      {message}
    </div>
  ) : null

  return { toast, showToast }
}
