import { useRef } from 'react'

// Accessible tabs (WAI-ARIA tabs pattern, arrow-key navigation).
//
//   <Tabs id="feed" label="Feed filter" tabs={[{ id: 'a', label: 'A' }]} value={v} onChange={setV} />
//   <TabPanel tabsId="feed" id="a" value={v}>...</TabPanel>

export default function Tabs({ id, label, tabs, value, onChange, className = '' }) {
  const refs = useRef({})

  function handleKeyDown(event, index) {
    const last = tabs.length - 1
    let next = null

    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
    if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = last
    if (next === null) return

    event.preventDefault()
    onChange(tabs[next].id)
    refs.current[tabs[next].id]?.focus()
  }

  return (
    <div className={`cl-tabs ${className}`.trim()} role="tablist" aria-label={label}>
      {tabs.map((tab, index) => {
        const selected = tab.id === value
        return (
          <button
            key={tab.id}
            ref={(node) => {
              refs.current[tab.id] = node
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`${id}-panel-${tab.id}`}
            tabIndex={selected ? 0 : -1}
            className="cl-tab"
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.label}
            {typeof tab.count === 'number' && (
              <span style={{ marginLeft: 6, opacity: 0.75 }}>{tab.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export function TabPanel({ tabsId, id, value, children, className = '' }) {
  if (id !== value) return null
  return (
    <div
      role="tabpanel"
      id={`${tabsId}-panel-${id}`}
      aria-labelledby={`${tabsId}-tab-${id}`}
      tabIndex={0}
      className={className}
    >
      {children}
    </div>
  )
}
