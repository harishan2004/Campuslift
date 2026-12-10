import { useState } from 'react'
import { Avatar, Badge, Button, Card, CardHeader, Chip, ChipRow, DemoNote, EmptyState, Field, Icon, Modal, SearchInput, Tabs, TabPanel, Tag } from '../../components/shared'
import useDemo from '../../state/useDemo'
import { PERSONA, RIDES, formatRideDay, getStudent } from '../../data/demoData'
import '../Social/Social.css'
import './Rides.css'

const DAY_OPTIONS = [0, 1, 2, 3, 4, 5, 6]
const FILTERS = ['All', 'Today', 'Tomorrow', 'Women only']

function RideCard({ ride }) {
  const { rideRequests, toggleRide } = useDemo()
  const driver = ride.mine ? PERSONA : getStudent(ride.driverId)
  const requested = Boolean(rideRequests[ride.id])
  const left = Math.max(0, ride.seats - (requested ? 1 : 0))

  return (
    <li className="cl-ride">
      <div className="cl-ride__top">
        <Avatar name={driver.name} size={44} />
        <div className="cl-ride__who">
          <strong>{ride.mine ? 'You' : driver.name}</strong>
          <small className="cl-muted">{ride.mine ? 'Your offered ride' : driver.university}</small>
        </div>
        <div className="cl-ride__cost"><strong>₹{ride.cost}</strong><small>per seat</small></div>
      </div>
      <div className="cl-ride__route" aria-label={`From ${ride.from} to ${ride.to}`}>
        <span className="cl-ride__stop"><Icon name="pin" size={16} />{ride.from}</span>
        <span className="cl-ride__line" aria-hidden="true" />
        <span className="cl-ride__stop"><Icon name="pin" size={16} />{ride.to}</span>
      </div>
      <p className="cl-ride__when"><Icon name="clock" size={16} /> {formatRideDay(ride.inDays)} · {ride.time}<span className={left === 0 ? 'cl-ride__full' : ''}>{left === 0 ? 'Full' : `${left} seat${left > 1 ? 's' : ''} left`}</span></p>
      {ride.notes.length > 0 && <div className="cl-item__tags">{ride.notes.map((n) => <Tag key={n}>{n}</Tag>)}</div>}
      <div className="cl-ride__action">
        {ride.mine ? <Badge tone="blue">Your ride</Badge> : (
          <Button size="sm" variant={requested ? 'secondary' : 'primary'} aria-pressed={requested} disabled={!requested && left === 0}
            aria-label={`${requested ? 'Cancel seat request for' : 'Request a seat on'} ${driver.name}'s ride to ${ride.to}`} onClick={() => toggleRide(ride.id)}>
            {requested ? 'Requested · Cancel' : left === 0 ? 'Full' : 'Request a seat'}
          </Button>
        )}
      </div>
    </li>
  )
}

function OfferForm({ onDone }) {
  const { addRide, notify } = useDemo()
  const [form, setForm] = useState({ from: '', to: '', inDays: 0, time: '09:00', seats: 2, cost: 50, notes: '' })
  const set = (key) => (event) => setForm((f) => ({ ...f, [key]: event.target.value }))
  const valid = form.from.trim() && form.to.trim() && form.from.trim().toLowerCase() !== form.to.trim().toLowerCase()

  function submit(event) {
    event.preventDefault()
    if (!valid) return
    addRide({
      from: form.from.trim(), to: form.to.trim(), inDays: Number(form.inDays), time: form.time,
      seats: Number(form.seats), cost: Number(form.cost) || 0,
      notes: form.notes.split(',').map((n) => n.trim()).filter(Boolean).slice(0, 4),
    })
    notify('Ride offered (demo)')
    onDone()
  }

  return (
    <form className="cl-ridform" onSubmit={submit}>
      <Field label="Leaving from" value={form.from} onChange={set('from')} maxLength={60} placeholder="e.g. Northbridge Campus Gate" required />
      <Field label="Going to" value={form.to} onChange={set('to')} maxLength={60} placeholder="e.g. Harbor City Station" required
        aria-invalid={Boolean(form.to) && form.from.trim().toLowerCase() === form.to.trim().toLowerCase()}
        hint={form.to && form.from.trim().toLowerCase() === form.to.trim().toLowerCase() ? 'Start and destination must differ' : undefined} />
      <label className="cl-field">
        <span className="cl-field__label">Day</span>
        <select className="cl-input" value={form.inDays} onChange={set('inDays')}>{DAY_OPTIONS.map((d) => <option key={d} value={d}>{formatRideDay(d)}</option>)}</select>
      </label>
      <Field label="Time" type="time" value={form.time} onChange={set('time')} required />
      <label className="cl-field">
        <span className="cl-field__label">Seats available</span>
        <select className="cl-input" value={form.seats} onChange={set('seats')}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n}>{n}</option>)}</select>
      </label>
      <Field label="Cost share per seat (₹)" type="number" min="0" max="2000" value={form.cost} onChange={set('cost')} />
      <div className="cl-ridform__wide">
        <Field label="Notes (comma separated)" value={form.notes} onChange={set('notes')} maxLength={80} placeholder="Music, Small luggage" />
      </div>
      <div className="cl-ridform__wide cl-modal-actions">
        <Button type="button" variant="ghost" onClick={onDone}>Cancel</Button>
        <Button type="submit" disabled={!valid}>Offer ride</Button>
      </div>
    </form>
  )
}

export default function RidesPage() {
  const { userRides, rideRequests } = useDemo()
  const [tab, setTab] = useState('find')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [offering, setOffering] = useState(false)

  const all = [...userRides, ...RIDES]
  const q = query.trim().toLowerCase()
  const shown = all.filter((r) => {
    const text = `${r.from} ${r.to}`.toLowerCase()
    const day = filter === 'Today' ? r.inDays === 0 : filter === 'Tomorrow' ? r.inDays === 1 : true
    const women = filter === 'Women only' ? r.notes.includes('Women only') : true
    return text.includes(q) && day && women
  })
  const requested = all.filter((r) => rideRequests[r.id])
  const mine = userRides
  const tabs = [
    { id: 'find', label: 'Find a ride' },
    { id: 'mine', label: 'My rides', count: requested.length + mine.length },
  ]
  const list = (rides, empty) => rides.length === 0 ? empty : <ul className="cl-ridelist">{rides.map((r) => <RideCard key={r.id} ride={r} />)}</ul>

  return (
    <div className="cl-page">
      <div className="cl-page__head">
        <div>
          <h1 className="cl-page__title">Campus Rides</h1>
          <p className="cl-page__sub">Share rides with verified students heading your way.</p>
        </div>
        <Button icon="plus" onClick={() => setOffering(true)}>Offer a ride</Button>
      </div>
      <DemoNote>Demo only: these rides are fictional and no real bookings or payments happen.</DemoNote>

      <div className="cl-split">
        <Card>
          <Tabs id="rides" label="Ride sections" tabs={tabs} value={tab} onChange={setTab} />
          <TabPanel tabsId="rides" id="find" value={tab}>
            <div className="cl-toolbar"><SearchInput label="Search routes" placeholder="Search by pickup or destination" value={query} onChange={setQuery} /></div>
            <ChipRow label="Filter rides">{FILTERS.map((f) => <Chip key={f} pressed={filter === f} onClick={() => setFilter(f)}>{f}</Chip>)}</ChipRow>
            {list(shown, <EmptyState icon="car" title="No rides match" text="Try another route or filter, or offer your own ride."
              action={<Button size="sm" variant="secondary" onClick={() => { setQuery(''); setFilter('All') }}>Clear filters</Button>} />)}
          </TabPanel>
          <TabPanel tabsId="rides" id="mine" value={tab}>
            <h2 className="cl-section-title cl-ride__sec">Requested seats</h2>
            {list(requested.filter((r) => !r.mine), <p className="cl-muted">You have not requested any seats yet.</p>)}
            <h2 className="cl-section-title cl-ride__sec">Rides you offer</h2>
            {list(mine, <p className="cl-muted">You have not offered a ride yet.</p>)}
          </TabPanel>
        </Card>

        <aside className="cl-split__side" aria-label="Safety tips">
          <Card>
            <CardHeader title="Ride safely" as="h2" />
            <ul className="cl-checklist is-plain">
              <li><Icon name="shield" size={16} /><span>Meet at busy, well-lit campus spots.</span></li>
              <li><Icon name="shield" size={16} /><span>Share your trip details with a friend.</span></li>
              <li><Icon name="shield" size={16} /><span>Confirm the driver and vehicle before getting in.</span></li>
            </ul>
          </Card>
        </aside>
      </div>

      {offering && (
        <Modal open onClose={() => setOffering(false)} title="Offer a ride" width={560}>
          <OfferForm onDone={() => setOffering(false)} />
        </Modal>
      )}
    </div>
  )
}
