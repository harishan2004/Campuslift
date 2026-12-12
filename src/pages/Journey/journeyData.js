import { learningPaths } from '../../data/learningPaths'

const KEY = 'campuslift-skill-progress'

// Lessons completed per path, read from the same browser storage Skill Builder writes to.
export function readLearning() {
  let stored = {}
  try {
    stored = JSON.parse(localStorage.getItem(KEY) || '{}')
  } catch {
    stored = {}
  }
  const paths = learningPaths.map((path) => {
    const done = Array.isArray(stored[path.id]) ? stored[path.id].filter((i) => i < path.lessons.length).length : 0
    return { id: path.id, title: path.title, total: path.lessons.length, done, percent: Math.round((done / path.lessons.length) * 100) }
  })
  return { paths, lessons: paths.reduce((sum, p) => sum + p.done, 0) }
}
