import { useEffect, useMemo, useState } from 'react'
import { supabase } from './lib/supabase'
import { Badge, Button, Card, DemoNote, EmptyState, Modal, ProgressBar, SearchInput } from './components/shared'
import { BrowseLayout, FilterGroup, ListingCard, PageHeader, ResultsBar } from './components/browse/Browse'
import './pages/Modules/Modules.css'

const learningPaths = [
  {
    id: 1,
    title: 'Web Development Fundamentals',
    category: 'Technology',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Learn HTML, CSS and JavaScript to build your first website.',
    lessons: ['Introduction to HTML', 'CSS Fundamentals', 'JavaScript Basics', 'Build Your First Website'],
  },
  {
    id: 2,
    title: 'Python Programming',
    category: 'Technology',
    level: 'Beginner',
    duration: '5 weeks',
    description: 'Understand Python fundamentals and write your first programs.',
    lessons: ['Python Introduction', 'Variables and Data Types', 'Conditions and Loops', 'Functions and Projects'],
  },
  {
    id: 3,
    title: 'Data Analytics',
    category: 'Technology',
    level: 'Intermediate',
    duration: '6 weeks',
    description: 'Explore data analysis, spreadsheets and visualisation.',
    lessons: ['Introduction to Data', 'Excel Fundamentals', 'Data Visualisation', 'Mini Analytics Project'],
  },
  {
    id: 4,
    title: 'Digital Marketing',
    category: 'Business',
    level: 'Beginner',
    duration: '3 weeks',
    description: 'Learn digital marketing, social media and online branding.',
    lessons: ['Marketing Fundamentals', 'Social Media Strategy', 'Content Marketing', 'Campaign Planning'],
  },
  {
    id: 5,
    title: 'Entrepreneurship Basics',
    category: 'Business',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Understand business ideas, customers and startup fundamentals.',
    lessons: ['Finding a Problem', 'Understanding Customers', 'Business Models', 'Pitch Your Idea'],
  },
  {
    id: 6,
    title: 'UI/UX Design',
    category: 'Design',
    level: 'Beginner',
    duration: '4 weeks',
    description: 'Learn user research, wireframes and interface design.',
    lessons: ['Design Fundamentals', 'User Research', 'Wireframing', 'Design a Mobile App'],
  },
  {
    id: 7,
    title: 'Public Speaking',
    category: 'Communication',
    level: 'Beginner',
    duration: '2 weeks',
    description: 'Improve confidence, presentations and communication.',
    lessons: ['Communication Basics', 'Organising Your Speech', 'Presentation Skills', 'Practice and Feedback'],
  },
]

const categories = ['All', 'Technology', 'Business', 'Design', 'Communication']
const STORAGE_KEY = 'campuslift-skill-progress'

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

export default function SkillBuilder() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [progress, setProgress] = useState(readProgress)
  const [selectedPath, setSelectedPath] = useState(null)
  const [userId, setUserId] = useState(null)
  const [syncStatus, setSyncStatus] = useState('Checking account...')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function loadStudentProgress(id) {
      setIsLoading(true)
      setSyncStatus('Loading your saved progress...')

      const { data, error } = await supabase
        .from('skill_progress')
        .select('skill_id, completed_lessons')
        .eq('user_id', id)

      if (!active) return

      if (error) {
        console.error('Could not load skill progress:', error)
        setSyncStatus('Could not sync. Showing locally saved progress.')
        setIsLoading(false)
        return
      }

      const savedProgress = {}
      for (const row of data || []) {
        savedProgress[row.skill_id] = Array.isArray(row.completed_lessons)
          ? row.completed_lessons
          : []
      }

      setProgress(savedProgress)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProgress))
      setSyncStatus('Your progress is synced with your account.')
      setIsLoading(false)
    }

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        const id = session?.user?.id || null
        if (!active) return

        setUserId(id)

        if (id) {
          loadStudentProgress(id)
        } else {
          setProgress(readProgress())
          setSyncStatus('Not signed in. Progress is saved on this device.')
          setIsLoading(false)
        }
      }
    )

    supabase.auth.getUser().then(({ data, error }) => {
      if (!active) return

      if (error) {
        setUserId(null)
        setProgress(readProgress())
        setSyncStatus('Not signed in. Progress is saved on this device.')
        setIsLoading(false)
        return
      }

      const id = data.user?.id || null
      setUserId(id)

      if (id) {
        loadStudentProgress(id)
      } else {
        setProgress(readProgress())
        setSyncStatus('Not signed in. Progress is saved on this device.')
        setIsLoading(false)
      }
    })

    return () => {
      active = false
      authListener.subscription.unsubscribe()
    }
  }, [])

  const filteredPaths = useMemo(() => {
    return learningPaths.filter((path) => {
      const matchesCategory = category === 'All' || path.category === category
      const matchesSearch = `${path.title} ${path.description} ${path.category}`
        .toLowerCase()
        .includes(search.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [category, search])

  async function toggleLesson(pathId, lessonIndex) {
    const current = progress[pathId] || []
    const updated = current.includes(lessonIndex)
      ? current.filter((item) => item !== lessonIndex)
      : [...current, lessonIndex]

    const next = { ...progress, [pathId]: updated }

    setProgress(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))

    if (!userId) {
      setSyncStatus('Saved on this device. Sign in to sync across devices.')
      return
    }

    setSyncStatus('Saving your progress...')

    const { error } = await supabase
      .from('skill_progress')
      .upsert(
        {
          user_id: userId,
          skill_id: String(pathId),
          completed_lessons: updated,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,skill_id' }
      )

    if (error) {
      console.error('Could not save skill progress:', error)
      setSyncStatus('Cloud save failed. Your progress remains saved on this device.')
    } else {
      setSyncStatus('Your progress is synced with your account.')
    }
  }

  function getCompleted(pathId) {
    return (progress[pathId] || []).length
  }

  const totalLessons = learningPaths.reduce(
    (total, path) => total + path.lessons.length, 0
  )

  const completedLessons = Object.values(progress).reduce(
    (total, lessons) => total + lessons.length, 0
  )

  const overallProgress = totalLessons
    ? Math.round((completedLessons / totalLessons) * 100)
    : 0

  const LOOK = {
    Technology: { icon: 'code', theme: 'ocean' },
    Business: { icon: 'briefcase', theme: 'sunset' },
    Design: { icon: 'sparkle', theme: 'violet' },
    Communication: { icon: 'message', theme: 'forest' },
  }
  const pathPercent = (path) => Math.round((getCompleted(path.id) / path.lessons.length) * 100)
  const reset = () => {
    setSearch('')
    setCategory('All')
  }

  const filters = (
    <>
      <SearchInput label="Search learning paths" placeholder="Search skills and paths" value={search} onChange={setSearch} />
      <FilterGroup title="Category" name="skill-category" options={categories} value={category} onChange={setCategory} />
    </>
  )

  return (
    <div className="cl-mod">
      <PageHeader
        eyebrow="Skill Builder"
        title="Build skills. Shape your future."
        subtitle="Explore practical learning paths, develop new abilities and track your progress as you learn."
        stats={[
          { value: learningPaths.length, label: 'Learning paths' },
          { value: completedLessons, label: 'Lessons done' },
          { value: `${overallProgress}%`, label: 'Overall' },
        ]}
      />

      <Card>
        <ProgressBar label="Your learning progress" value={overallProgress} />
        <p className="cl-muted" role="status" style={{ marginTop: 'var(--cl-space-2)' }}>
          {isLoading ? 'Loading...' : syncStatus}
        </p>
      </Card>

      <BrowseLayout filters={filters}>
        <ResultsBar count={filteredPaths.length} noun={filteredPaths.length === 1 ? 'path available' : 'paths available'} onReset={reset} />
        {filteredPaths.length > 0 ? (
          <ul className="cl-listings">
            {filteredPaths.map((path) => {
              const percentage = pathPercent(path)
              const look = LOOK[path.category] || LOOK.Technology
              return (
                <ListingCard
                  key={path.id}
                  icon={look.icon}
                  theme={look.theme}
                  badge={<Badge tone="blue">{path.category}</Badge>}
                  title={path.title}
                  subtitle={`${path.level} · ${path.duration} · ${path.lessons.length} lessons`}
                  description={path.description}
                  extra={<ProgressBar label="Your progress" value={percentage} tone={percentage === 100 ? 'green' : 'blue'} />}
                  actions={
                    <Button size="sm" iconRight="chevron-right" onClick={() => setSelectedPath(path)}>
                      {percentage === 100 ? 'Review lessons' : 'View learning path'}
                    </Button>
                  }
                />
              )
            })}
          </ul>
        ) : (
          <EmptyState icon="book" title="No learning paths found" text="Try another search term or category."
            action={<Button size="sm" variant="secondary" onClick={reset}>Clear filters</Button>} />
        )}
      </BrowseLayout>

      <DemoNote>Learning paths are starter content created for the CampusLift demo. Detailed learning materials will be added in a future update.</DemoNote>

      {selectedPath && (
        <Modal open onClose={() => setSelectedPath(null)} title={selectedPath.title} width={560}
          footer={<Button onClick={() => setSelectedPath(null)}>Done</Button>}>
          <div className="cl-modal-sections">
            <p>{selectedPath.description}</p>
            <ProgressBar label="Path progress" value={pathPercent(selectedPath)} />
            <div>
              <h3>Your lessons</h3>
              <div className="skill-lesson-list">
                {selectedPath.lessons.map((lesson, index) => {
                  const isCompleted = (progress[selectedPath.id] || []).includes(index)
                  return (
                    <label className={`cl-lesson ${isCompleted ? 'is-done' : ''}`.trim()} key={index}>
                      <input type="checkbox" checked={isCompleted} onChange={() => toggleLesson(selectedPath.id, index)} />
                      <span>{lesson}</span>
                      <small>{isCompleted ? 'Completed' : 'Not completed'}</small>
                    </label>
                  )
                })}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
