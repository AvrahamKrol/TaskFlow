import type { Task } from '../types/task.types.js'
import { saveToStorage, loadFromStorage } from './util.service.js'

const STORAGE_KEY = 'tasks'

export const tasksService = {
  getTasks,
  // getTaskById,
  addTask,
  updateTask,
  removeTask,
}

function getTasks(): Promise<Task[]> {
  return new Promise<Task[]>((res) => {
    setTimeout(() => {
      const tasks = loadFromStorage(STORAGE_KEY) || []
      res(tasks)
    }, 500)
  })
}

// async function getTaskById(
//   taskId: string | undefined,
// ): Promise<Task | undefined> {
//   const tasks = await getTasks()
//   return tasks.find((task) => task.id === taskId)
// }

async function addTask(newTask: Task): Promise<Task> {
  const tasks = await getTasks()

  const tasksToSave = [newTask, ...tasks]
  saveToStorage(STORAGE_KEY, tasksToSave)
  return newTask
}

async function removeTask(taskId: string): Promise<Task[]> {
  const tasks = await getTasks()
  const newTasks = tasks.filter((task) => task.id !== taskId)
  saveToStorage(STORAGE_KEY, newTasks)
  return newTasks
}

async function updateTask(taskToUpdate: Task): Promise<Task | undefined> {
  const tasks = await getTasks()
  const hasTask = tasks.some((task) => task.id === taskToUpdate.id)
  if (!hasTask) return undefined

  const updatedTasks = tasks.map((task) => {
    return task.id === taskToUpdate.id ? taskToUpdate : task
  })
  saveToStorage(STORAGE_KEY, updatedTasks)
  return taskToUpdate
}
