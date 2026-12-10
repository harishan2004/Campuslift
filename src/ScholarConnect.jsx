import { useMemo, useState } from 'react'
import { Badge, Button, DemoNote, EmptyState, IconButton, Modal, SearchInput } from './components/shared'
import { BrowseLayout, ListingCard, PageHeader, ResultsBar } from './components/browse/Browse'
import './pages/Modules/Modules.css'

const scholarships = [
  {
    id: 1,
    name: 'National Merit Scholarship',
    provider: 'Sample Government Programme',
    category: 'Government',
    country: 'India',
    level: 'Undergraduate',
    amount: 'Amount to be verified',
    deadline: 'Demo listing',
    eligibility: 'Illustrative listing for undergraduate students with qualifying academic performance.',
    description: 'A sample government scholarship listing demonstrating how students can explore financial support opportunities.',
    documents: ['Academic records', 'Identity proof', 'Institution details']
  },
  {
    id: 2,
    name: 'Women in STEM Scholarship',
    provider: 'Sample Education Foundation',
    category: 'Private',
    country: 'India',
    level: 'Undergraduate',
    amount: 'Amount to be verified',
    deadline: 'Demo listing',
    eligibility: 'Illustrative listing for students pursuing science, technology, engineering or mathematics.',
    description: 'A sample scholarship concept designed to demonstrate opportunities supporting women in STEM education.',
    documents: ['Academic records', 'Statement of purpose', 'Identity proof']
  },
  {
    id: 3,
    name: 'International Study Grant',
    provider: 'Sample Global Foundation',
    category: 'International',
    country: 'Worldwide',
    level: 'Postgraduate',
    amount: 'Amount to be verified',
    deadline: 'Demo listing',
    eligibility: 'Illustrative listing for students planning postgraduate study abroad.',
    description: 'A sample international education funding opportunity for students exploring postgraduate studies.',
    documents: ['Academic transcripts', 'Admission details', 'Study plan']
  },
  {
    id: 4,
    name: 'Technical Education Support',
    provider: 'Sample Skills Trust',
    category: 'Private',
    country: 'India',
    level: 'Diploma',
    amount: 'Amount to be verified',
    deadline: 'Demo listing',
    eligibility: 'Illustrative listing for students enrolled in technical diploma programmes.',
    description: 'A sample education support programme for students pursuing technical qualifications.',
    documents: ['Enrollment proof', 'Academic records', 'Identity proof']
  },
  {
    id: 5,
    name: 'Research Excellence Grant',
    provider: 'Sample Research Foundation',
    category: 'Research',
    country: 'Worldwide',
    level: 'Doctoral',
    amount: 'Amount to be verified',
    deadline: 'Demo listing',
    eligibility: 'Illustrative listing for doctoral students conducting academic research.',
    description: 'A sample research funding listing for students developing research projects.',
    documents: ['Research proposal', 'Academic records', 'Supervisor details']
  },
  {
    id: 6,
    name: 'School Achievement Award',
    provider: 'Sample Learning Foundation',
    category: 'Private',
    country: 'India',
    level: 'School',
    amount: 'Amount to be verified',
    deadline: 'Demo listing',
    eligibility: 'Illustrative listing for school students with strong academic performance.',
    description: 'A sample financial support listing for students continuing their school education.',
    documents: ['School records', 'Identity proof', 'Parent or guardian details']
  },
  {
    id: 7,
    name: 'International Merit Award',
    provider: 'Sample University Programme',
    category: 'International',
    country: 'Worldwide',
    level: 'Postgraduate',
    amount: 'Amount to be verified',
    deadline: 'Demo listing',
    eligibility: 'Illustrative listing for postgraduate applicants with strong academic records.',
    description: 'A sample university scholarship concept for students considering international education.',
    documents: ['Academic transcripts', 'Admission details', 'Personal statement']
  },
  {
    id: 8,
    name: 'Community Leadership Award',
    provider: 'Sample Community Foundation',
    category: 'Private',
    country: 'India',
    level: 'Undergraduate',
    amount: 'Amount to be verified',
    deadline: 'Demo listing',
    eligibility: 'Illustrative listing for students involved in community initiatives and volunteering.',
    description: 'A sample award highlighting leadership, volunteering and community contributions.',
    documents: ['Activity records', 'Recommendation letter', 'Academic records']
  }
]

const categories = ['All', 'Government', 'Private', 'International', 'Research']
const levels = ['All', 'School', 'Diploma', 'Undergraduate', 'Postgraduate', 'Doctoral']
const countries = ['All', 'India', 'Worldwide']

const CATEGORY_LOOK = {
  Government: { icon: 'cap', theme: 'ocean' },
  Private: { icon: 'book', theme: 'violet' },
  International: { icon: 'compass', theme: 'sky' },
  Research: { icon: 'sparkle', theme: 'forest' },
}

const SAVED_KEY = 'campuslift-saved-scholarships'

function ScholarConnect() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [level, setLevel] = useState('All')
  const [country, setCountry] = useState('All')
  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SAVED_KEY) || '[]')
    } catch {
      return []
    }
  })
  const [savedOnly, setSavedOnly] = useState(false)
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return scholarships.filter((item) => {
      const matchesSearch = [item.name, item.provider, item.category, item.country, item.level].some((value) => value.toLowerCase().includes(query))
      return matchesSearch &&
        (category === 'All' || item.category === category) &&
        (level === 'All' || item.level === level) &&
        (country === 'All' || item.country === country) &&
        (!savedOnly || saved.includes(item.id))
    })
  }, [search, category, level, country, saved, savedOnly])

  const toggleSaved = (id) => {
    setSaved((previous) => {
      const updated = previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id]
      localStorage.setItem(SAVED_KEY, JSON.stringify(updated))
      return updated
    })
  }

  const clearFilters = () => {
    setSearch('')
    setCategory('All')
    setLevel('All')
    setCountry('All')
    setSavedOnly(false)
  }

  const select = (label, value, setter, options) => (
    <label className="cl-filterselect">
      {label}
      <select className="cl-input" value={value} onChange={(e) => setter(e.target.value)}>
        {options.map((item) => <option key={item}>{item}</option>)}
      </select>
    </label>
  )

  const filters = (
    <>
      <SearchInput label="Search scholarships" placeholder="Search scholarships, providers" value={search} onChange={setSearch} />
      {select('Category', category, setCategory, categories)}
      {select('Education level', level, setLevel, levels)}
      {select('Country', country, setCountry, countries)}
      <label className="cl-filtercheck">
        <input type="checkbox" checked={savedOnly} onChange={(e) => setSavedOnly(e.target.checked)} />
        Saved scholarships only
      </label>
    </>
  )

  return (
    <div className="cl-mod">
      <PageHeader
        eyebrow="ScholarConnect"
        title="Find support for your education journey."
        subtitle="Explore scholarship categories, understand eligibility requirements and organize opportunities worth researching."
        stats={[
          { value: scholarships.length, label: 'Sample listings' },
          { value: saved.length, label: 'Saved scholarships' },
        ]}
      />
      <DemoNote>All entries are illustrative demo listings, not verified active scholarships. Always confirm details through an official provider website before applying.</DemoNote>

      <BrowseLayout filters={filters}>
        <ResultsBar count={filtered.length} noun={filtered.length === 1 ? 'sample listing found' : 'sample listings found'} onReset={clearFilters} />
        {filtered.length > 0 ? (
          <ul className="cl-listings">
            {filtered.map((item) => {
              const look = CATEGORY_LOOK[item.category] || CATEGORY_LOOK.Private
              return (
                <ListingCard
                  key={item.id}
                  icon={look.icon}
                  theme={look.theme}
                  badge={<Badge tone="blue">{item.category}</Badge>}
                  title={item.name}
                  subtitle={item.provider}
                  description={item.description}
                  meta={[
                    { icon: 'cap', text: item.level },
                    { icon: 'compass', text: item.country },
                    { icon: 'shield', text: item.amount },
                  ]}
                  save={
                    <IconButton icon="heart" label={saved.includes(item.id) ? 'Remove saved scholarship' : 'Save scholarship'}
                      pressed={saved.includes(item.id)} onClick={() => toggleSaved(item.id)} />
                  }
                  actions={
                    <>
                      <span className="cl-listing__note">{item.deadline}</span>
                      <Button size="sm" iconRight="chevron-right" onClick={() => setSelected(item)}>View details</Button>
                    </>
                  }
                />
              )
            })}
          </ul>
        ) : (
          <EmptyState icon="cap" title="No scholarships found" text="Try changing your search or filters."
            action={<Button size="sm" variant="secondary" onClick={clearFilters}>Clear filters</Button>} />
        )}
      </BrowseLayout>

      {selected && (
        <Modal
          open
          onClose={() => setSelected(null)}
          title={selected.name}
          width={600}
          footer={
            <>
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
              <Button variant={saved.includes(selected.id) ? 'secondary' : 'primary'} icon="heart" aria-pressed={saved.includes(selected.id)} onClick={() => toggleSaved(selected.id)}>
                {saved.includes(selected.id) ? 'Saved' : 'Save scholarship'}
              </Button>
            </>
          }
        >
          <div className="cl-modal-sections">
            <p><Badge tone="blue">{selected.category}</Badge> <strong>{selected.provider}</strong></p>
            <p>{selected.description}</p>
            <div><h3>Eligibility information</h3><p>{selected.eligibility}</p></div>
            <div><h3>Suggested documents to research</h3><ul>{selected.documents.map((doc) => <li key={doc}>{doc}</li>)}</ul></div>
            <ul>
              <li><strong>Education level:</strong> {selected.level}</li>
              <li><strong>Country:</strong> {selected.country}</li>
              <li><strong>Deadline:</strong> {selected.deadline}</li>
            </ul>
            <DemoNote>Demo content only. Provider, eligibility, funding amount and application dates have not been verified. Do not submit personal documents or payments based on this listing.</DemoNote>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default ScholarConnect
