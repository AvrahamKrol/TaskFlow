import { createContext } from 'react'
import type { Task } from '../types/task.types'

interface TasksContextValue {
  tasks: Task[]
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>
  addTask: (task: Task) => Promise<void>
  updateTask: (taskToUpdate: Task) => Promise<void>
  loadTasks: () => Promise<void>
  removeTask: (id: string) => Promise<void>
}

export const TasksContext = createContext<TasksContextValue | undefined>(
  undefined,
)
