import { useMemo, useState } from 'react'
import { Avatar, Badge, Button, DemoBadge, DemoNote, EmptyState, Icon, Modal, SearchInput } from './components/shared'
import { BrowseLayout, FilterGroup, PageHeader, ResultsBar } from './components/browse/Browse'
import './pages/Modules/Modules.css'

const mentors = [
  {
    id: 1,
    name: 'Aarav Sharma',
    role: 'Senior Software Engineer',
    company: 'Technology',
    expertise: 'Software Development',
    experience: '6 years',
    bio: 'Helps students understand software engineering fundamentals, build projects and prepare for technical interviews.',
    skills: ['JavaScript', 'React', 'Node.js', 'Problem Solving'],
    availability: 'Career guidance'
  },
  {
    id: 2,
    name: 'Priya Nair',
    role: 'Data Analyst',
    company: 'Data & Analytics',
    expertise: 'Data Analytics',
    experience: '5 years',
    bio: 'Guides aspiring analysts through data skills, portfolio projects and practical career preparation.',
    skills: ['Python', 'SQL', 'Excel', 'Power BI'],
    availability: 'Portfolio guidance'
  },
  {
    id: 3,
    name: 'Daniel Thomas',
    role: 'UX Design Lead',
    company: 'Design',
    expertise: 'UI/UX Design',
    experience: '8 years',
    bio: 'Supports students learning user research, interface design and design thinking through practical feedback.',
    skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    availability: 'Design feedback'
  },
  {
    id: 4,
    name: 'Meera Krishnan',
    role: 'Cybersecurity Specialist',
    company: 'Cybersecurity',
    expertise: 'Cybersecurity',
    experience: '7 years',
    bio: 'Shares learning guidance on security fundamentals, networking and responsible cybersecurity practice.',
    skills: ['Networking', 'Security Basics', 'Linux', 'Risk Analysis'],
    availability: 'Learning roadmap'
  },
  {
    id: 5,
    name: 'Rohan Patel',
    role: 'Startup Founder',
    company: 'Entrepreneurship',
    expertise: 'Entrepreneurship',
    experience: '9 years',
    bio: 'Helps early-stage student founders think through customer problems, validation and business models.',
    skills: ['Idea Validation', 'Business Models', 'Pitching', 'Strategy'],
    availability: 'Startup guidance'
  },
  {
    id: 6,
    name: 'Sarah Williams',
    role: 'Digital Marketing Manager',
    company: 'Marketing',
    expertise: 'Digital Marketing',
    experience: '6 years',
    bio: 'Provides guidance on digital campaigns, content strategy and building practical marketing portfolios.',
    skills: ['SEO', 'Content Strategy', 'Analytics', 'Social Media'],
    availability: 'Career guidance'
  },
  {
    id: 7,
    name: 'Karthik Rao',
    role: 'Product Manager',
    company: 'Product Management',
    expertise: 'Product Management',
    experience: '10 years',
    bio: 'Helps students understand product thinking, prioritization, teamwork and product case studies.',
    skills: ['Product Strategy', 'Research', 'Roadmapping', 'Communication'],
    availability: 'Interview preparation'
  },
  {
    id: 8,
    name: 'Ananya Das',
    role: 'Research Associate',
    company: 'Research',
    expertise: 'Research & Academics',
    experience: '5 years',
    bio: 'Supports students exploring academic research, project planning and postgraduate study preparation.',
    skills: ['Research Methods', 'Academic Writing', 'Data Collection', 'Presentations'],
    availability: 'Research guidance'
  }
]

const expertiseOptions = [
  'All',
  'Software Development',
  'Data Analytics',
  'UI/UX Design',
  'Cybersecurity',
  'Entrepreneurship',
  'Digital Marketing',
  'Product Management',
  'Research & Academics'
]

const REQUESTS_KEY = 'campuslift-mentor-requests'

function MentorConnect() {
  const [search, setSearch] = useState('')
  const [expertise, setExpertise] = useState('All')
  const [selected, setSelected] = useState(null)
  const [requests, setRequests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(REQUESTS_KEY) || '[]')
    } catch {
      return []
    }
  })

  const filteredMentors = useMemo(() => {
    const query = search.toLowerCase().trim()
    return mentors.filter((mentor) => {
      const searchable = [mentor.name, mentor.role, mentor.expertise, mentor.company, ...mentor.skills].join(' ').toLowerCase()
      return searchable.includes(query) && (expertise === 'All' || mentor.expertise === expertise)
    })
  }, [search, expertise])

  const sendRequest = (mentor) => {
    if (requests.includes(mentor.id)) return
    const updated = [...requests, mentor.id]
    setRequests(updated)
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(updated))
  }

  const reset = () => {
    setSearch('')
    setExpertise('All')
  }

  const filters = (
    <>
      <SearchInput label="Search mentors" placeholder="Search mentors, skills, roles" value={search} onChange={setSearch} />
      <FilterGroup title="Area of expertise" name="mentor-expertise" options={expertiseOptions} value={expertise} onChange={setExpertise} />
    </>
  )

  return (
    <div className="cl-mod">
      <PageHeader
        eyebrow="MentorConnect"
        title="Learn from people who have been there."
        subtitle="Explore mentor profiles, discover professional expertise and find guidance for your academic and career journey."
        stats={[
          { value: mentors.length, label: 'Sample mentors' },
          { value: requests.length, label: 'Demo requests' },
        ]}
      />
      <DemoNote>All mentor profiles are fictional sample content, not verified real people. Connection requests are stored only in this browser and are not sent to anyone.</DemoNote>

      <BrowseLayout filters={filters}>
        <ResultsBar count={filteredMentors.length} noun={filteredMentors.length === 1 ? 'sample profile found' : 'sample profiles found'} onReset={reset} />
        {filteredMentors.length > 0 ? (
          <ul className="cl-listings">
            {filteredMentors.map((mentor) => (
              <li key={mentor.id} className="cl-listing">
                <Avatar name={mentor.name} size={56} />
                <div className="cl-listing__body">
                  <div className="cl-listing__head">
                    <div>
                      <h3 className="cl-listing__title">{mentor.name}</h3>
                      <p className="cl-listing__sub">{mentor.role}</p>
                    </div>
                    <DemoBadge>Sample profile</DemoBadge>
                  </div>
                  <div><Badge tone="blue">{mentor.expertise}</Badge></div>
                  <p className="cl-listing__desc">{mentor.bio}</p>
                  <ul className="cl-listing__meta">
                    <li><Icon name="briefcase" size={15} />{mentor.experience} experience</li>
                    <li><Icon name="sparkle" size={15} />{mentor.availability}</li>
                  </ul>
                  <ul className="cl-listing__tags">{mentor.skills.slice(0, 3).map((skill) => <li key={skill}>{skill}</li>)}</ul>
                  <div className="cl-listing__actions">
                    <Button size="sm" variant="secondary" onClick={() => setSelected(mentor)}>View profile</Button>
                    <Button size="sm" disabled={requests.includes(mentor.id)} onClick={() => sendRequest(mentor)}>
                      {requests.includes(mentor.id) ? 'Requested' : 'Connect'}
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState icon="users" title="No mentors found" text="Try another name, skill or area of expertise."
            action={<Button size="sm" variant="secondary" onClick={reset}>Clear filters</Button>} />
        )}
      </BrowseLayout>

      {selected && (
        <Modal
          open
          onClose={() => setSelected(null)}
          title={`${selected.name}`}
          width={600}
          footer={
            <>
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
              <Button disabled={requests.includes(selected.id)} onClick={() => sendRequest(selected)}>
                {requests.includes(selected.id) ? 'Demo request recorded' : 'Send demo connection request'}
              </Button>
            </>
          }
        >
          <div className="cl-modal-sections">
            <p><DemoBadge>Sample mentor profile</DemoBadge> <strong>{selected.role}</strong></p>
            <p>{selected.bio}</p>
            <div><h3>Area of expertise</h3><p>{selected.expertise}</p></div>
            <div><h3>Experience</h3><p>{selected.experience}</p></div>
            <div><h3>Skills</h3><ul className="cl-listing__tags">{selected.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>
            <div><h3>Suggested mentoring topics</h3><p>{selected.availability}</p></div>
            <DemoNote>This is a demonstration profile. No real mentor is contacted and no message is sent.</DemoNote>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default MentorConnect
