import type { ReactNode } from 'react'
import { TasksContext } from './TaskContext'
import { useTasks } from '../hooks/useTasks'

interface TasksProviderProps {
  children: ReactNode
}

export function TasksProvider({ children }: TasksProviderProps) {
  const { tasks, setTasks, loadTasks, addTask, updateTask, removeTask } =
    useTasks()

  return (
    <TasksContext.Provider
      value={{ tasks, setTasks, loadTasks, addTask, removeTask, updateTask }}
    >
      {children}
    </TasksContext.Provider>
  )
}
