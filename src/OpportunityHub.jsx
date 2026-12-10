
import { useMemo, useState } from 'react'
import { Badge, Button, DemoNote, EmptyState, IconButton, Modal, SearchInput } from './components/shared'
import { BrowseLayout, FilterGroup, ListingCard, PageHeader, ResultsBar } from './components/browse/Browse'
import './pages/Modules/Modules.css'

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

const CATEGORY_LOOK = {
  Internship: { icon: 'briefcase', theme: 'ocean' },
  Competition: { icon: 'trophy', theme: 'sunset' },
  Hackathon: { icon: 'code', theme: 'violet' },
  Project: { icon: 'code', theme: 'sky' },
  Event: { icon: 'calendar', theme: 'forest' },
}

const SAVED_KEY = 'campuslift-saved-opportunities'

function OpportunityHub() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SAVED_KEY) || '[]')
    } catch {
      return []
    }
  })
  const [selected, setSelected] = useState(null)
  const [showSavedOnly, setShowSavedOnly] = useState(false)

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return opportunities.filter((item) => {
      const matchesSearch = [item.title, item.organization, item.category, item.location, ...item.skills]
        .some((value) => value.toLowerCase().includes(query))
      return matchesSearch && (category === 'All' || item.category === category) && (!showSavedOnly || saved.includes(item.id))
    })
  }, [search, category, saved, showSavedOnly])

  const counts = useMemo(
    () => categories.map((value) => ({ value, count: value === 'All' ? opportunities.length : opportunities.filter((o) => o.category === value).length })),
    [],
  )

  const toggleSaved = (id) => {
    setSaved((previous) => {
      const updated = previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id]
      localStorage.setItem(SAVED_KEY, JSON.stringify(updated))
      return updated
    })
  }

  const reset = () => {
    setSearch('')
    setCategory('All')
    setShowSavedOnly(false)
  }

  const filters = (
    <>
      <SearchInput label="Search opportunities" placeholder="Search roles or skills" value={search} onChange={setSearch} />
      <FilterGroup title="Category" name="opp-category" options={counts} value={category} onChange={setCategory} />
      <label className="cl-filtercheck">
        <input type="checkbox" checked={showSavedOnly} onChange={(e) => setShowSavedOnly(e.target.checked)} />
        Saved opportunities only
      </label>
    </>
  )

  const saveButton = (item) => (
    <IconButton
      icon="heart"
      label={saved.includes(item.id) ? 'Remove saved opportunity' : 'Save opportunity'}
      pressed={saved.includes(item.id)}
      onClick={() => toggleSaved(item.id)}
    />
  )

  return (
    <div className="cl-mod">
      <PageHeader
        eyebrow="Opportunity Hub"
        title="Discover opportunities. Shape your future."
        subtitle="Internships, competitions, hackathons, projects and events that help you grow beyond the classroom."
        stats={[
          { value: opportunities.length, label: 'Sample listings' },
          { value: saved.length, label: 'Saved by you' },
        ]}
      />
      <DemoNote>These are sample listings created to test CampusLift. They are not verified live opportunities and are not open for applications.</DemoNote>

      <BrowseLayout filters={filters}>
        <ResultsBar count={filtered.length} noun={filtered.length === 1 ? 'listing found' : 'listings found'} onReset={reset} />
        {filtered.length > 0 ? (
          <ul className="cl-listings">
            {filtered.map((item) => {
              const look = CATEGORY_LOOK[item.category] || CATEGORY_LOOK.Project
              return (
                <ListingCard
                  key={item.id}
                  icon={look.icon}
                  theme={look.theme}
                  badge={<Badge tone="blue">{item.category}</Badge>}
                  title={item.title}
                  subtitle={item.organization}
                  description={item.description}
                  meta={[
                    { icon: 'pin', text: item.location },
                    { icon: 'clock', text: item.duration },
                    { icon: 'compass', text: item.mode },
                  ]}
                  tags={item.skills}
                  save={saveButton(item)}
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
          <EmptyState icon="briefcase" title="No opportunities found" text="Try another search or category."
            action={<Button size="sm" variant="secondary" onClick={reset}>Clear filters</Button>} />
        )}
      </BrowseLayout>

      {selected && (
        <Modal
          open
          onClose={() => setSelected(null)}
          title={selected.title}
          width={600}
          footer={
            <>
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
              <Button variant={saved.includes(selected.id) ? 'secondary' : 'primary'} icon="heart" aria-pressed={saved.includes(selected.id)} onClick={() => toggleSaved(selected.id)}>
                {saved.includes(selected.id) ? 'Saved' : 'Save opportunity'}
              </Button>
            </>
          }
        >
          <div className="cl-modal-sections">
            <p><Badge tone="blue">{selected.category}</Badge> <strong>{selected.organization}</strong></p>
            <p>{selected.description}</p>
            <div>
              <h3>Opportunity information</h3>
              <ul>
                <li>Location: {selected.location}</li>
                <li>Mode: {selected.mode}</li>
                <li>Duration: {selected.duration}</li>
                <li>Status: Sample listing, not verified or open for applications</li>
              </ul>
            </div>
            <div>
              <h3>Skills involved</h3>
              <ul className="cl-listing__tags">{selected.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </div>
            <DemoNote>This is sample demonstration content. No application submission is available yet.</DemoNote>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default OpportunityHub
