import { useState } from 'react'
import { Badge, Button, Card, CardHeader, DemoNote, EmptyState, Field } from './components/shared'
import { PageHeader } from './components/browse/Browse'
import './pages/Modules/Modules.css'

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
    <div className="cl-mod">
      <PageHeader
        eyebrow="CareerAI"
        title="Discover a career that matches your interests."
        subtitle="Explore career paths, understand the skills required and get practical steps to begin your professional journey."
      />
      <DemoNote>CareerAI currently uses predefined educational recommendations. These suggestions are exploratory, not professional career advice, guaranteed job matches or predictions from a live AI model.</DemoNote>

      <div className="cl-browse">
        <aside className="cl-browse__filters" aria-label="Your goals">
          <CardHeader title="Let's understand your goals" as="h2" />
          <p className="cl-muted">Answer three simple questions to explore suitable career paths.</p>
          <form onSubmit={exploreCareers} className="career-form">
            <Field as="select" label="What interests you most?" value={interest} onChange={(e) => setInterest(e.target.value)}>
              <option>Technology</option><option>Business</option><option>Design</option><option>Communication</option>
            </Field>
            <Field as="select" label="What is your current skill level?" value={level} onChange={(e) => setLevel(e.target.value)}>
              <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
            </Field>
            <Field as="select" label="What is your main goal?" value={goal} onChange={(e) => setGoal(e.target.value)}>
              <option>Employment</option><option>Higher Studies</option><option>Freelancing</option><option>Entrepreneurship</option>
            </Field>
            <Button type="submit" iconRight="chevron-right" block>Explore my career paths</Button>
          </form>
        </aside>

        <div className="cl-browse__main">
          {results.length > 0 ? (
            <>
              <p className="cl-muted" role="status">
                {results.length} career path{results.length > 1 ? 's' : ''} based on your interest in {interest.toLowerCase()} and your goal of {goal.toLowerCase()}. Your selected level is {level.toLowerCase()}.
              </p>
              <div className="cl-careers">
                {results.map((career) => (
                  <Card as="article" key={career.title}>
                    <Badge tone="blue">{career.field}</Badge>
                    <h3 className="cl-career__title">{career.title}</h3>
                    <p className="cl-career__desc">{career.description}</p>
                    <h4 className="cl-career__sub">Skills to develop</h4>
                    <ul className="cl-listing__tags">{career.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                    <h4 className="cl-career__sub">Your suggested starting plan</h4>
                    <ol className="cl-steps">
                      {career.steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  </Card>
                ))}
              </div>
            </>
          ) : (
            <EmptyState icon="sparkle" title="Your career exploration starts here" text="Complete the short assessment to see career paths and suggested next steps." />
          )}
        </div>
      </div>
    </div>
  )
}

export default CareerAI
