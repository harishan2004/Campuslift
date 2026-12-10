import { useMemo, useState } from 'react'
import useModalBehavior from './hooks/useModalBehavior'
import './ScholarConnect.css'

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

function ScholarConnect() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [level, setLevel] = useState('All')
  const [country, setCountry] = useState('All')
  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('campuslift-saved-scholarships') || '[]')
    } catch {
      return []
    }
  })
  const [savedOnly, setSavedOnly] = useState(false)
  const [selected, setSelected] = useState(null)
  const modalRef = useModalBehavior(Boolean(selected), () => setSelected(null))

  const filtered = useMemo(() => {
    const query = search.toLowerCase()

    return scholarships.filter((item) => {
      const matchesSearch = [
        item.name,
        item.provider,
        item.category,
        item.country,
        item.level
      ].some((value) => value.toLowerCase().includes(query))

      return matchesSearch &&
        (category === 'All' || item.category === category) &&
        (level === 'All' || item.level === level) &&
        (country === 'All' || item.country === country) &&
        (!savedOnly || saved.includes(item.id))
    })
  }, [search, category, level, country, saved, savedOnly])

  const toggleSaved = (id) => {
    setSaved((previous) => {
      const updated = previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]

      localStorage.setItem('campuslift-saved-scholarships', JSON.stringify(updated))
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

  return (
    <div className="scholar-page">
      <section className="scholar-hero">
        <span className="scholar-eyebrow">CAMPUSLIFT SCHOLARCONNECT</span>
        <h1>Find support for your education journey.</h1>
        <p>
          Explore scholarship categories, understand eligibility requirements
          and organize opportunities worth researching.
        </p>
        <div className="scholar-hero-stats">
          <div><strong>{scholarships.length}</strong><span>Sample listings</span></div>
          <div><strong>{saved.length}</strong><span>Saved scholarships</span></div>
        </div>
      </section>

      <section className="scholar-search-panel">
        <input
          type="search"
          placeholder="Search scholarships, providers or countries..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <button
          className={savedOnly ? 'active' : ''}
          onClick={() => setSavedOnly((value) => !value)}
        >
          {savedOnly ? 'Show all' : '♡ Saved scholarships'}
        </button>
      </section>

      <section className="scholar-filters">
        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          Education level
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            {levels.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          Country
          <select value={country} onChange={(e) => setCountry(e.target.value)}>
            {countries.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </section>

      <section className="scholar-results-heading">
        <div>
          <h2>Explore scholarships</h2>
          <p>{filtered.length} sample listings found</p>
        </div>
        <button onClick={clearFilters}>Reset filters</button>
      </section>

      {filtered.length > 0 ? (
        <section className="scholar-grid">
          {filtered.map((item) => (
            <article className="scholar-card" key={item.id}>
              <div className="scholar-card-top">
                <span className="scholar-category">{item.category}</span>
                <button
                  className={saved.includes(item.id) ? 'saved' : ''}
                  onClick={() => toggleSaved(item.id)}
                  aria-label="Save scholarship"
                >
                  {saved.includes(item.id) ? '♥' : '♡'}
                </button>
              </div>
              <h3>{item.name}</h3>
              <p className="scholar-provider">{item.provider}</p>
              <p className="scholar-description">{item.description}</p>
              <div className="scholar-meta">
                <span>🎓 {item.level}</span>
                <span>🌍 {item.country}</span>
              </div>
              <div className="scholar-amount">{item.amount}</div>
              <div className="scholar-card-footer">
                <span>{item.deadline}</span>
                <button onClick={() => setSelected(item)}>View details →</button>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="scholar-empty">
          <h3>No scholarships found</h3>
          <p>Try changing your search or filters.</p>
          <button onClick={clearFilters}>Clear filters</button>
        </section>
      )}

      {selected && (
        <div className="scholar-modal-backdrop" onClick={() => setSelected(null)}>
          <section className="scholar-modal" ref={modalRef} role="dialog" aria-modal="true" aria-label={selected.name} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
            <button className="scholar-close" onClick={() => setSelected(null)} aria-label="Close details">×</button>
            <span className="scholar-category">{selected.category}</span>
            <h2>{selected.name}</h2>
            <p className="scholar-provider">{selected.provider}</p>
            <p>{selected.description}</p>
            <h3>Eligibility information</h3>
            <p>{selected.eligibility}</p>
            <h3>Suggested documents to research</h3>
            <ul>{selected.documents.map((doc) => <li key={doc}>{doc}</li>)}</ul>
            <p><strong>Education level:</strong> {selected.level}</p>
            <p><strong>Country:</strong> {selected.country}</p>
            <p><strong>Deadline:</strong> {selected.deadline}</p>
            <button className="scholar-save-button" onClick={() => toggleSaved(selected.id)}>
              {saved.includes(selected.id) ? '♥ Saved' : '♡ Save scholarship'}
            </button>
            <p className="scholar-warning">
              Demo content only. Provider, eligibility, funding amount and
              application dates have not been verified. Do not submit personal
              documents or payments based on this listing.
            </p>
          </section>
        </div>
      )}

      <p className="scholar-disclaimer">
        All current entries are illustrative demo listings, not verified active
        scholarships. Always confirm details through an official provider
        website before applying.
      </p>
    </div>
  )
}

export default ScholarConnect
