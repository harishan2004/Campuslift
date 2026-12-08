import { createContext } from 'react'

// Holds the shared state for the demonstration screens (likes, saves, connections...).
// Provided by <DemoProvider>, read with the useDemo() hook.
export const DemoContext = createContext(null)
