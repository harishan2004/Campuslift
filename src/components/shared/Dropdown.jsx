import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import useOnClickOutside from '../../hooks/useOnClickOutside'

const DropdownContext = createContext({ close: () => {} })

// Menu button + popup menu.
//
//   <Dropdown label="Profile menu" trigger={(props) => <IconButton icon="user" label="Profile" {...props} />}>
//     <MenuItem icon="user" to="/profile">View profile</MenuItem>
//   </Dropdown>
//
// `trigger` receives { onClick, 'aria-haspopup', 'aria-expanded' } to spread on the button.
// Children may also be a function: ({ close }) => ...  (useful for custom panels such as notifications).
export default function Dropdown({ trigger, children, align = 'right', label, panel = false, className = '', menuClassName = '' }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const menuRef = useRef(null)

  const [restoreFocus, setRestoreFocus] = useState(false)

  // `close` only sets state, so it is safe to hand to render-prop children.
  const close = useCallback((returnFocus = false) => {
    setOpen(false)
    if (returnFocus) setRestoreFocus(true)
  }, [])

  // After the menu closes via keyboard or item choice, put focus back on the trigger.
  const wasOpen = useRef(false)
  useEffect(() => {
    if (wasOpen.current && !open && restoreFocus) {
      rootRef.current?.querySelector('[aria-haspopup]')?.focus()
    }
    wasOpen.current = open
  }, [open, restoreFocus])

  useOnClickOutside(rootRef, () => close(false), open)

  // Move focus into the menu when it opens.
  useEffect(() => {
    if (!open || panel) return
    menuRef.current?.querySelector('[role="menuitem"]')?.focus()
  }, [open, panel])

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      close(true)
      return
    }
    if (panel) return

    const items = Array.from(menuRef.current?.querySelectorAll('[role="menuitem"]') || [])
    const index = items.indexOf(document.activeElement)

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      items[(index + 1) % items.length]?.focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      items[(index - 1 + items.length) % items.length]?.focus()
    } else if (event.key === 'Tab') {
      close(false)
    }
  }

  const triggerProps = {
    onClick: () => {
      setRestoreFocus(false)
      setOpen((value) => !value)
    },
    'aria-haspopup': panel ? 'dialog' : 'menu',
    'aria-expanded': open,
  }

  return (
    <div className={`cl-dropdown ${className}`.trim()} ref={rootRef} onKeyDown={handleKeyDown}>
      {trigger(triggerProps)}
      {open && (
        <DropdownContext.Provider value={{ close }}>
          <div
            ref={menuRef}
            className={`cl-menu cl-menu--${align} ${menuClassName}`.trim()}
            role={panel ? 'dialog' : 'menu'}
            aria-label={label}
          >
            {typeof children === 'function' ? children({ close }) : children}
          </div>
        </DropdownContext.Provider>
      )}
    </div>
  )
}

export function MenuItem({ icon, to, danger = false, onClick, children }) {
  const { close } = useContext(DropdownContext)
  const classes = `cl-menu-item ${danger ? 'cl-menu-item--danger' : ''}`.trim()

  const content = (
    <>
      {icon && <Icon name={icon} size={18} />}
      {children}
    </>
  )

  if (to) {
    return (
      <Link to={to} role="menuitem" className={classes} onClick={() => close(false)}>
        {content}
      </Link>
    )
  }

  return (
    <button
      type="button"
      role="menuitem"
      className={classes}
      onClick={(event) => {
        onClick?.(event)
        close(true)
      }}
    >
      {content}
    </button>
  )
}

export function MenuDivider() {
  return <hr className="cl-menu-divider" />
}
