// Multi-line text field -> bullet list.
export function Lines({ text }) {
  const items = (text || '').split('\n').map((s) => s.trim()).filter(Boolean)
  if (items.length === 0) return <p className="cl-mission__none">Not specified.</p>
  if (items.length === 1) return <p>{items[0]}</p>
  return <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
}
