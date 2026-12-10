import { useEffect, useMemo, useState } from 'react'
import { supabase } from './lib/supabase'
import useModalBehavior from './hooks/useModalBehavior'
import './SkillBuilder.css'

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
  const modalRef = useModalBehavior(Boolean(selectedPath), () => setSelectedPath(null))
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

  return (
    <section className="skill-builder">
      <div className="skill-hero">
        <span className="skill-eyebrow">CAMPUSLIFT · MODULE 01</span>
        <h1>Build skills. Shape your future.</h1>
        <p>
          Explore practical learning paths, develop new abilities
          and track your progress as you learn.
        </p>

        <div className="skill-overview">
          <div>
            <strong>{learningPaths.length}</strong>
            <span>Learning paths</span>
          </div>
          <div>
            <strong>{completedLessons}</strong>
            <span>Lessons completed</span>
          </div>
          <div>
            <strong>{overallProgress}%</strong>
            <span>Overall progress</span>
          </div>
        </div>
      </div>

      <div className="skill-progress-panel">
        <div className="skill-progress-heading">
          <div>
            <h2>Your learning progress</h2>
            <p>Every completed lesson brings you one step forward.</p>
          </div>
          <strong>{overallProgress}%</strong>
        </div>

        <div className="skill-progress-track">
          <div style={{ width: `${overallProgress}%` }} />
        </div>
        <p className="skill-sync-status" role="status">
          {isLoading ? 'Loading...' : syncStatus}
        </p>
      </div>

      <div className="skill-library">
        <div className="skill-library-heading">
          <div>
            <span className="skill-eyebrow">EXPLORE AND LEARN</span>
            <h2>Learning paths</h2>
          </div>
          <span>{filteredPaths.length} paths available</span>
        </div>

        <input
          className="skill-search"
          type="search"
          placeholder="Search skills and learning paths..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="skill-categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? 'selected' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="skill-path-grid">
          {filteredPaths.map((path) => {
            const completed = getCompleted(path.id)
            const percentage = Math.round(
              (completed / path.lessons.length) * 100
            )

            return (
              <article className="skill-path-card" key={path.id}>
                <span className="skill-category-label">{path.category}</span>
                <h3>{path.title}</h3>
                <p>{path.description}</p>

                <div className="skill-path-meta">
                  <span>{path.level}</span>
                  <span>{path.duration}</span>
                  <span>{path.lessons.length} lessons</span>
                </div>

                <div className="skill-card-progress">
                  <div>
                    <span>Your progress</span>
                    <strong>{percentage}%</strong>
                  </div>
                  <div className="skill-progress-track">
                    <div style={{ width: `${percentage}%` }} />
                  </div>
                </div>

                <button
                  className="skill-open-button"
                  onClick={() => setSelectedPath(path)}
                >
                  {percentage === 100 ? 'Review lessons' : 'View learning path'}
                  <span>→</span>
                </button>
              </article>
            )
          })}
        </div>

        {filteredPaths.length === 0 && (
          <div className="skill-empty">
            <h3>No learning paths found</h3>
            <p>Try another search term or category.</p>
          </div>
        )}
      </div>

      {selectedPath && (
        <div className="skill-modal-backdrop" onClick={() => setSelectedPath(null)}>
          <section
            className="skill-modal"
            ref={modalRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="skill-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="skill-modal-close"
              onClick={() => setSelectedPath(null)}
              aria-label="Close learning path"
            >
              ×
            </button>

            <span className="skill-eyebrow">{selectedPath.category}</span>
            <h2 id="skill-modal-title">{selectedPath.title}</h2>
            <p>{selectedPath.description}</p>

            <h3>Your lessons</h3>

            <div className="skill-lesson-list">
              {selectedPath.lessons.map((lesson, index) => {
                const isCompleted = (progress[selectedPath.id] || [])
                  .includes(index)

                return (
                  <label className="skill-lesson" key={index}>
                    <input
                      type="checkbox"
                      checked={isCompleted}
                      onChange={() => toggleLesson(selectedPath.id, index)}
                    />
                    <span>{lesson}</span>
                    <small>{isCompleted ? 'Completed' : 'Not completed'}</small>
                  </label>
                )
              })}
            </div>

            <p className="skill-demo-note">
              Learning path preview: these are starter lesson outlines.
              Detailed learning materials will be added in a future update.
            </p>
          </section>
        </div>
      )}

      <p className="skill-disclaimer">
        Learning paths are starter content created for the CampusLift demo.
      </p>
    </section>
  )
}
