import { useEffect, useRef, useState } from 'react'

import { useTasksContext } from '../hooks/useTasksContext'
import { makeId } from '../services/util.service'
import type { Task } from '../types/task.types'

export const TaskList = () => {
  const { tasks, addTask, removeTask } = useTasksContext()
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [isVisible, setIsVisible] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  async function handleClick() {
    const newTask: Task = {
      id: makeId(),
      title: 'New Task',
      desc: 'The harder the easier',
      status: 'todo',
      createdAt: Date.now(),
      createdBy: 'Joe Doe',
      priority: 'low',
      tag: 'personal',
      type: 'feature',
    }
    try {
      setIsLoading(true)
      await addTask(newTask)
    } catch (err) {
      console.error(err)
      showMsg(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  async function handleRemove(id: string) {
    try {
      await removeTask(id)
    } catch (err) {
      console.error(err)
      showMsg(err instanceof Error ? err.message : 'Failed to remove task')
    }
  }

  function showMsg(msg: string) {
    window.clearTimeout(timerRef.current)
    setErrorMsg(msg)
    setIsVisible(true)

    timerRef.current = window.setTimeout(() => {
      setIsVisible(false)
    }, 2000)
  }

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current)
  }, [])

  return (
    <section className="grid py-5">
      <div
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ${
          isVisible ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={`rounded bg-red-100 p-3 text-red-700 transition-all duration-300 ease-in-out ${
              isVisible
                ? 'translate-x-0 opacity-100'
                : '-translate-x-full opacity-0'
            }`}
          >
            <p>{errorMsg}</p>
          </div>
        </div>
      </div>
      <button
        className="place-self-start px-1.5 py-1"
        onClick={handleClick}
        disabled={isLoading}
      >
        {isLoading ? 'Adding' : 'Add Task'}
      </button>

      <ul className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between border border-(--clr-li-border) p-2 shadow-[3px_3px_2px_var(--clr-li-border)]"
          >
            {task.id}

            <button
              className="text-[red] hover:bg-white"
              onClick={() => handleRemove(task.id)}
            >
              x
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
