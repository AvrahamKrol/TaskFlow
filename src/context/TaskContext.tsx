import { createContext } from 'react'
import type { Task } from '../types/task.types'

interface TasksContextValue {
  tasks: Task[]
  loadTasks: () => Promise<void>
  // getById: (id: string | undefined) => Promise<Task | undefined>
  addTask: (task: Task) => Promise<void>
  updateTask: (taskToUpdate: Task) => Promise<void>
  removeTask: (id: string) => Promise<void>
}

export const TasksContext = createContext<TasksContextValue | undefined>(
  undefined,
)
