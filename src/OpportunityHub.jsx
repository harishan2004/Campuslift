
import { useMemo, useState } from 'react'
import useModalBehavior from './hooks/useModalBehavior'
import './OpportunityHub.css'

const opportunities = [
  {
    id: 1,
    title: 'Frontend Developer Intern',
    organization: 'TechStart Solutions',
    category: 'Internship',
    mode: 'Remote',
    location: 'India',
    duration: '3 months',
    description: 'Learn frontend development by working on real-world web projects with an experienced development team.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    deadline: 'Demo listing',
    link: '',
  },
  {
    id: 2,
    title: 'Campus Innovation Challenge',
    organization: 'Future Innovators',
    category: 'Competition',
    mode: 'Online',
    location: 'Worldwide',
    duration: '4 weeks',
    description: 'Present an innovative solution to a real-world problem and receive feedback from industry professionals.',
    skills: ['Innovation', 'Problem Solving', 'Presentation'],
    deadline: 'Demo listing',
    link: '',
  },
  {
    id: 3,
    title: 'Junior Data Analyst Intern',
    organization: 'DataWorks',
    category: 'Internship',
    mode: 'Hybrid',
    location: 'Bengaluru, India',
    duration: '6 months',
    description: 'Explore datasets, create reports and learn practical data analysis techniques.',
    skills: ['Python', 'Excel', 'SQL', 'Data Analysis'],
    deadline: 'Demo listing',
    link: '',
  },
  {
    id: 4,
    title: 'National Student Hackathon',
    organization: 'Campus Tech Community',
    category: 'Hackathon',
    mode: 'Online',
    location: 'India',
    duration: '48 hours',
    description: 'Collaborate with other students to build a technology solution and present your prototype.',
    skills: ['Coding', 'Teamwork', 'Technology'],
    deadline: 'Demo listing',
    link: '',
  },
  {
    id: 5,
    title: 'UI/UX Design Trainee',
    organization: 'Creative Labs',
    category: 'Internship',
    mode: 'Remote',
    location: 'India',
    duration: '2 months',
    description: 'Build design skills through wireframing, prototyping and user experience projects.',
    skills: ['Figma', 'UI Design', 'UX Research'],
    deadline: 'Demo listing',
    link: '',
  },
  {
    id: 6,
    title: 'Student Startup Pitch Event',
    organization: 'Young Entrepreneurs Network',
    category: 'Event',
    mode: 'Offline',
    location: 'Chennai, India',
    duration: '1 day',
    description: 'Present your startup idea, connect with fellow founders and receive constructive feedback.',
    skills: ['Entrepreneurship', 'Pitching', 'Communication'],
    deadline: 'Demo listing',
    link: '',
  },
  {
    id: 7,
    title: 'Open Source Contributor Program',
    organization: 'Open Dev Community',
    category: 'Project',
    mode: 'Remote',
    location: 'Worldwide',
    duration: 'Self-paced',
    description: 'Contribute to collaborative software projects and develop a practical development portfolio.',
    skills: ['Git', 'GitHub', 'Programming'],
    deadline: 'Demo listing',
    link: '',
  },
  {
    id: 8,
    title: 'Digital Marketing Trainee',
    organization: 'Growth Studio',
    category: 'Internship',
    mode: 'Hybrid',
    location: 'India',
    duration: '3 months',
    description: 'Learn content strategy, social media marketing and campaign analysis.',
    skills: ['SEO', 'Content', 'Social Media'],
    deadline: 'Demo listing',
    link: '',
  },
]

const categories = [
  'All',
  'Internship',
  'Competition',
  'Hackathon',
  'Project',
  'Event',
]

function OpportunityHub() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('campuslift-saved-opportunities') || '[]')
    } catch {
      return []
    }
  })
  const [selected, setSelected] = useState(null)
  const modalRef = useModalBehavior(Boolean(selected), () => setSelected(null))
  const [showSavedOnly, setShowSavedOnly] = useState(false)

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      const query = search.toLowerCase()

      const matchesSearch = [
        item.title,
        item.organization,
        item.category,
        item.location,
        ...item.skills,
      ].some((value) => value.toLowerCase().includes(query))

      const matchesCategory =
        category === 'All' || item.category === category

      const matchesSaved =
        !showSavedOnly || saved.includes(item.id)

      return matchesSearch && matchesCategory && matchesSaved
    })
  }, [search, category, saved, showSavedOnly])

  const toggleSaved = (id) => {
    setSaved((previous) => {
      const updated = previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]

      localStorage.setItem(
        'campuslift-saved-opportunities',
        JSON.stringify(updated)
      )

      return updated
    })
  }

  return (
    <div className="opportunity-hub">
      <section className="opportunity-hero">
        <span className="opportunity-eyebrow">CAMPUSLIFT OPPORTUNITY HUB</span>
        <h1>Discover opportunities. Shape your future.</h1>
        <p>
          Explore internships, competitions, hackathons, projects and events
          that help you grow beyond the classroom.
        </p>
        <div className="opportunity-hero-stats">
          <div>
            <strong>{opportunities.length}</strong>
            <span>Sample listings</span>
          </div>
          <div>
            <strong>{saved.length}</strong>
            <span>Saved by you</span>
          </div>
        </div>
      </section>

      <section className="opportunity-controls">
        <input
          className="opportunity-search"
          type="search"
          placeholder="Search opportunities, skills or organizations..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <button
          className={`opportunity-saved-filter ${showSavedOnly ? 'active' : ''}`}
          onClick={() => setShowSavedOnly((value) => !value)}
        >
          {showSavedOnly ? 'Show all' : '♡ Saved opportunities'}
        </button>
      </section>

      <section className="opportunity-categories">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? 'active' : ''}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </section>

      <section className="opportunity-results-heading">
        <div>
          <h2>Explore opportunities</h2>
          <p>{filteredOpportunities.length} listings found</p>
        </div>
      </section>

      {filteredOpportunities.length > 0 ? (
        <section className="opportunity-grid">
          {filteredOpportunities.map((item) => (
            <article className="opportunity-card" key={item.id}>
              <div className="opportunity-card-top">
                <span className="opportunity-category-label">
                  {item.category}
                </span>
                <button
                  className={`opportunity-bookmark ${saved.includes(item.id) ? 'saved' : ''}`}
                  onClick={() => toggleSaved(item.id)}
                  aria-label={saved.includes(item.id) ? 'Remove saved opportunity' : 'Save opportunity'}
                >
                  {saved.includes(item.id) ? '♥' : '♡'}
                </button>
              </div>

              <h3>{item.title}</h3>
              <p className="opportunity-organization">{item.organization}</p>
              <p className="opportunity-description">{item.description}</p>

              <div className="opportunity-meta">
                <span>📍 {item.location}</span>
                <span>◷ {item.duration}</span>
                <span>↗ {item.mode}</span>
              </div>

              <div className="opportunity-skills">
                {item.skills.slice(0, 3).map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <div className="opportunity-card-footer">
                <span>{item.deadline}</span>
                <button onClick={() => setSelected(item)}>
                  View details →
                </button>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="opportunity-empty">
          <h3>No opportunities found</h3>
          <p>Try another search or category.</p>
          <button
            onClick={() => {
              setSearch('')
              setCategory('All')
              setShowSavedOnly(false)
            }}
          >
            Clear filters
          </button>
        </div>
      )}

      {selected && (
        <div
          className="opportunity-modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <section
            className="opportunity-modal"
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            tabIndex={-1}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="opportunity-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close details"
            >
              ×
            </button>

            <span className="opportunity-category-label">
              {selected.category}
            </span>
            <h2>{selected.title}</h2>
            <p className="opportunity-organization">
              {selected.organization}
            </p>

            <p>{selected.description}</p>

            <h3>Opportunity information</h3>
            <ul>
              <li>Location: {selected.location}</li>
              <li>Mode: {selected.mode}</li>
              <li>Duration: {selected.duration}</li>
              <li>Status: Sample listing — not verified or open for applications</li>
            </ul>

            <h3>Skills involved</h3>
            <div className="opportunity-skills">
              {selected.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <button
              className="opportunity-modal-save"
              onClick={() => toggleSaved(selected.id)}
            >
              {saved.includes(selected.id) ? '♥ Saved' : '♡ Save opportunity'}
            </button>

            <p className="opportunity-demo-disclaimer">
              This is sample demonstration content. The organization and
              opportunity details have not been verified. No application
              submission is available yet.
            </p>
          </section>
        </div>
      )}

      <p className="opportunity-disclaimer">
        Demo version: These are sample listings created to test CampusLift.
        They are not verified live opportunities and are not open for
        applications.
      </p>
    </div>
  )
}

export default OpportunityHub
