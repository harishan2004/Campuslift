import { useState } from 'react'
import './CareerAI.css'

const careerPaths = [
  {
    title: 'Frontend Developer',
    field: 'Technology',
    interests: ['Technology'],
    goals: ['Employment', 'Freelancing', 'Entrepreneurship'],
    description: 'Create websites and interactive applications using modern web technologies.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    steps: ['Learn HTML and CSS', 'Practice JavaScript', 'Build React projects', 'Create a portfolio']
  },
  {
    title: 'Data Analyst',
    field: 'Technology',
    interests: ['Technology', 'Business'],
    goals: ['Employment', 'Higher Studies'],
    description: 'Transform data into useful insights that help organizations make decisions.',
    skills: ['Excel', 'SQL', 'Python', 'Data Visualization'],
    steps: ['Learn spreadsheet analysis', 'Study SQL', 'Practice Python', 'Build data projects']
  },
  {
    title: 'Cybersecurity Analyst',
    field: 'Technology',
    interests: ['Technology'],
    goals: ['Employment', 'Higher Studies'],
    description: 'Help organizations identify security risks and protect digital systems.',
    skills: ['Networking', 'Linux', 'Security Fundamentals', 'Problem Solving'],
    steps: ['Learn computer networks', 'Study Linux basics', 'Understand security concepts', 'Practice in legal lab environments']
  },
  {
    title: 'Digital Marketing Specialist',
    field: 'Business',
    interests: ['Business', 'Communication'],
    goals: ['Employment', 'Freelancing', 'Entrepreneurship'],
    description: 'Help businesses grow through online marketing, content and campaigns.',
    skills: ['SEO', 'Content Marketing', 'Analytics', 'Social Media'],
    steps: ['Learn marketing fundamentals', 'Study SEO', 'Practice content creation', 'Build a campaign portfolio']
  },
  {
    title: 'Product Manager',
    field: 'Business',
    interests: ['Business', 'Technology', 'Communication'],
    goals: ['Employment', 'Entrepreneurship'],
    description: 'Connect customer needs, business strategy and product development.',
    skills: ['Communication', 'Research', 'Planning', 'Problem Solving'],
    steps: ['Understand product development', 'Learn user research', 'Practice prioritization', 'Create a sample product plan']
  },
  {
    title: 'UI/UX Designer',
    field: 'Design',
    interests: ['Design', 'Technology'],
    goals: ['Employment', 'Freelancing'],
    description: 'Design intuitive digital experiences that solve real user problems.',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'User Research'],
    steps: ['Study design principles', 'Learn Figma', 'Create wireframes', 'Build a design portfolio']
  },
  {
    title: 'Content Strategist',
    field: 'Communication',
    interests: ['Communication', 'Business', 'Design'],
    goals: ['Employment', 'Freelancing', 'Entrepreneurship'],
    description: 'Plan and create useful content for brands, communities and audiences.',
    skills: ['Writing', 'Research', 'Storytelling', 'Content Planning'],
    steps: ['Practice writing', 'Learn audience research', 'Build a content calendar', 'Create sample campaigns']
  },
  {
    title: 'Entrepreneur',
    field: 'Business',
    interests: ['Business', 'Technology', 'Design', 'Communication'],
    goals: ['Entrepreneurship'],
    description: 'Identify problems, validate ideas and develop solutions that create value.',
    skills: ['Problem Solving', 'Business Planning', 'Communication', 'Leadership'],
    steps: ['Identify a real problem', 'Interview potential customers', 'Test a small solution', 'Develop a business model']
  }
]

function CareerAI() {
  const [interest, setInterest] = useState('Technology')
  const [level, setLevel] = useState('Beginner')
  const [goal, setGoal] = useState('Employment')
  const [results, setResults] = useState([])

  const exploreCareers = (event) => {
    event.preventDefault()

    const matches = careerPaths
      .filter((career) => career.interests.includes(interest) && career.goals.includes(goal))
      .map((career) => ({
        ...career,
        match: 100
      }))

    setResults(matches)
  }

  return (
    <main className="career-page">
      <section className="career-hero">
        <span className="career-eyebrow">CAMPUSLIFT CAREERAI</span>
        <h1>Discover a career that matches your interests.</h1>
        <p>
          Explore career paths, understand the skills required and get
          practical steps to begin your professional journey.
        </p>
      </section>

      <section className="career-assessment">
        <div className="career-section-heading">
          <span>01 / YOUR PROFILE</span>
          <h2>Let's understand your goals</h2>
          <p>Answer three simple questions to explore suitable career paths.</p>
        </div>

        <form onSubmit={exploreCareers} className="career-form">
          <label>
            What interests you most?
            <select value={interest} onChange={(e) => setInterest(e.target.value)}>
              <option>Technology</option>
              <option>Business</option>
              <option>Design</option>
              <option>Communication</option>
            </select>
          </label>

          <label>
            What is your current skill level?
            <select value={level} onChange={(e) => setLevel(e.target.value)}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </label>

          <label>
            What is your main goal?
            <select value={goal} onChange={(e) => setGoal(e.target.value)}>
              <option>Employment</option>
              <option>Higher Studies</option>
              <option>Freelancing</option>
              <option>Entrepreneurship</option>
            </select>
          </label>

          <button type="submit">Explore my career paths →</button>
        </form>
      </section>

      {results.length > 0 && (
        <section className="career-results">
          <div className="career-section-heading">
            <span>02 / YOUR EXPLORATION RESULTS</span>
            <h2>Career paths to explore</h2>
            <p>
              Based on your interest in {interest.toLowerCase()} and your goal
              of {goal.toLowerCase()}. Your selected level is {level.toLowerCase()}.
            </p>
          </div>

          <div className="career-grid">
            {results.map((career) => (
              <article className="career-card" key={career.title}>
                <span className="career-field">{career.field}</span>
                <h3>{career.title}</h3>
                <p>{career.description}</p>

                <h4>Skills to develop</h4>
                <div className="career-skills">
                  {career.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <h4>Your suggested starting plan</h4>
                <ol>
                  {career.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>
      )}

      {results.length === 0 && (
        <section className="career-empty">
          <div>✦</div>
          <h3>Your career exploration starts here</h3>
          <p>Complete the short assessment to see career paths and suggested next steps.</p>
        </section>
      )}

      <p className="career-disclaimer">
        CareerAI currently uses predefined educational recommendations.
        These suggestions are exploratory, not professional career advice,
        guaranteed job matches or predictions from a live AI model.
      </p>
    </main>
  )
}

export default CareerAI
