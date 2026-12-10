import { useMemo, useState } from 'react'
import useModalBehavior from './hooks/useModalBehavior'
import './MentorConnect.css'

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

function MentorConnect() {
  const [search, setSearch] = useState('')
  const [expertise, setExpertise] = useState('All')
  const [selected, setSelected] = useState(null)
  const modalRef = useModalBehavior(Boolean(selected), () => setSelected(null))
  const [requests, setRequests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('campuslift-mentor-requests') || '[]')
    } catch {
      return []
    }
  })

  const filteredMentors = useMemo(() => {
    const query = search.toLowerCase().trim()

    return mentors.filter((mentor) => {
      const searchable = [
        mentor.name,
        mentor.role,
        mentor.expertise,
        mentor.company,
        ...mentor.skills
      ].join(' ').toLowerCase()

      return searchable.includes(query) &&
        (expertise === 'All' || mentor.expertise === expertise)
    })
  }, [search, expertise])

  const sendRequest = (mentor) => {
    if (requests.includes(mentor.id)) return

    const updated = [...requests, mentor.id]
    setRequests(updated)
    localStorage.setItem('campuslift-mentor-requests', JSON.stringify(updated))
  }

  return (
    <div className="mentor-page">
      <section className="mentor-hero">
        <span className="mentor-eyebrow">CAMPUSLIFT MENTORCONNECT</span>
        <h1>Learn from people who have been there.</h1>
        <p>
          Explore mentor profiles, discover professional expertise and find
          guidance for your academic and career journey.
        </p>
        <div className="mentor-stats">
          <div>
            <strong>{mentors.length}</strong>
            <span>Sample mentor profiles</span>
          </div>
          <div>
            <strong>{requests.length}</strong>
            <span>Demo requests made</span>
          </div>
        </div>
      </section>

      <section className="mentor-search-panel">
        <input
          type="search"
          placeholder="Search mentors, skills or job roles..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          value={expertise}
          onChange={(event) => setExpertise(event.target.value)}
        >
          {expertiseOptions.map((item) => (
            <option key={item} value={item}>
              {item === 'All' ? 'All areas of expertise' : item}
            </option>
          ))}
        </select>
      </section>

      <section className="mentor-heading">
        <div>
          <h2>Explore mentors</h2>
          <p>{filteredMentors.length} sample profiles found</p>
        </div>
        <button onClick={() => { setSearch(''); setExpertise('All') }}>
          Reset filters
        </button>
      </section>

      {filteredMentors.length > 0 ? (
        <section className="mentor-grid">
          {filteredMentors.map((mentor) => (
            <article className="mentor-card" key={mentor.id}>
              <div className="mentor-card-top">
                <div className="mentor-avatar">
                  {mentor.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}
                </div>
                <span className="mentor-demo-tag">Sample profile</span>
              </div>

              <h3>{mentor.name}</h3>
              <p className="mentor-role">{mentor.role}</p>

              <div className="mentor-expertise">{mentor.expertise}</div>

              <p className="mentor-bio">{mentor.bio}</p>

              <div className="mentor-experience">
                <span>💼 {mentor.experience} experience</span>
                <span>🎯 {mentor.availability}</span>
              </div>

              <div className="mentor-skills">
                {mentor.skills.slice(0, 3).map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <div className="mentor-card-actions">
                <button
                  className="mentor-view-button"
                  onClick={() => setSelected(mentor)}
                >
                  View profile
                </button>
                <button
                  className="mentor-connect-button"
                  disabled={requests.includes(mentor.id)}
                  onClick={() => sendRequest(mentor)}
                >
                  {requests.includes(mentor.id) ? 'Requested' : 'Connect'}
                </button>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="mentor-empty">
          <h3>No mentors found</h3>
          <p>Try another name, skill or area of expertise.</p>
          <button onClick={() => { setSearch(''); setExpertise('All') }}>
            Clear filters
          </button>
        </section>
      )}

      {selected && (
        <div className="mentor-modal-backdrop" onClick={() => setSelected(null)}>
          <section className="mentor-modal" ref={modalRef} role="dialog" aria-modal="true" aria-label={`${selected.name} profile`} tabIndex={-1} onClick={(event) => event.stopPropagation()}>
            <button
              className="mentor-close"
              onClick={() => setSelected(null)}
              aria-label="Close profile"
            >
              ×
            </button>

            <div className="mentor-modal-avatar">
              {selected.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}
            </div>

            <span className="mentor-demo-tag">Sample mentor profile</span>
            <h2>{selected.name}</h2>
            <p className="mentor-role">{selected.role}</p>
            <p>{selected.bio}</p>

            <h3>Area of expertise</h3>
            <p>{selected.expertise}</p>

            <h3>Experience</h3>
            <p>{selected.experience}</p>

            <h3>Skills</h3>
            <div className="mentor-skills mentor-modal-skills">
              {selected.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <h3>Suggested mentoring topics</h3>
            <p>{selected.availability}</p>

            <button
              className="mentor-modal-connect"
              disabled={requests.includes(selected.id)}
              onClick={() => sendRequest(selected)}
            >
              {requests.includes(selected.id)
                ? 'Demo request recorded'
                : 'Send demo connection request'}
            </button>

            <p className="mentor-modal-note">
              This is a demonstration profile. No real mentor is contacted
              and no message is sent.
            </p>
          </section>
        </div>
      )}

      <p className="mentor-disclaimer">
        All mentor profiles are fictional sample content created to demonstrate
        CampusLift. They are not verified real people. Connection requests are
        stored only in this browser and are not sent to anyone.
      </p>
    </div>
  )
}

export default MentorConnect
