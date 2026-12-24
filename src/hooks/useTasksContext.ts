import { useContext } from 'react'
import { TasksContext } from '../context/TaskContext'

export function useTasksContext() {
  const context = useContext(TasksContext)

  if (context === undefined) {
    throw new Error('TaskList must be inside TasksProvider')
  }

  return context
}
