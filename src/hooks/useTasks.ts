import { useState, useEffect, useCallback } from 'react'
import type { Task } from '../types/task.types'
import { tasksService } from '../services/tasks.service.local'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])

  const loadTasks = useCallback(async () => {
    try {
      const tasks = await tasksService.getTasks()
      setTasks(tasks)
    } catch (err) {
      console.error(err)
    }
  }, [])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  // async function getById(id: string | undefined) {
  //   try {
  //     return await tasksService.getTaskById(id)
  //   } catch (err) {
  //     console.error(err)
  //     throw err
  //   }
  // }

  async function addTask(newTask: Task): Promise<void> {
    try {
      const savedTask = await tasksService.addTask(newTask)
      setTasks((prevTasks) => [savedTask, ...prevTasks])
    } catch (err) {
      console.error(err)
      throw err
    }
  }

  async function updateTask(taskToUpdate: Task): Promise<void> {
    try {
      const updatedTask = await tasksService.updateTask(taskToUpdate)
      if (updatedTask) {
        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task.id === updatedTask.id ? updatedTask : task,
          ),
        )
      }
    } catch (err) {
      console.log(err)
      throw err
    }
  }

  async function removeTask(taskId: string) {
    try {
      const tasksAfterDeleting = await tasksService.removeTask(taskId)
      setTasks(tasksAfterDeleting)
    } catch (err) {
      console.error(err)
      throw err
    }
  }

  return { tasks, loadTasks, addTask, updateTask, removeTask }
}
