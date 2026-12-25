import type { ReactNode } from 'react'
import { TasksContext } from './TaskContext'
import { useTasks } from '../hooks/useTasks'

interface TasksProviderProps {
  children: ReactNode
}

export function TasksProvider({ children }: TasksProviderProps) {
  const { tasks, loadTasks, addTask, updateTask, removeTask } = useTasks()

  return (
    <TasksContext.Provider
      value={{ tasks, loadTasks, addTask, removeTask, updateTask }}
    >
      {children}
    </TasksContext.Provider>
  )
}
