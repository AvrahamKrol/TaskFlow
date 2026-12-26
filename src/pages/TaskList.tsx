import { useEffect, useRef, useState } from 'react'
import { SquarePen, X, CalendarDays } from 'lucide-react'

import { useTasksContext } from '../hooks/useTasksContext'
import { makeId, getFutureDate } from '../services/util.service'
import { capitalize } from '../helpers'
import type { Task } from '../types/task.types'

const tagStyles: Record<
  string,
  { taskBg: string; tagBg: string; text: string }
> = {
  personal: {
    taskBg: 'bg-(--clr-task-personal)',
    tagBg: 'bg-(--clr-tag-personal)',
    text: 'text-(--clr-text-personal)',
  },
  development: {
    taskBg: 'bg-(--clr-task-development)',
    tagBg: 'bg-(--clr-tag-development)',
    text: 'text-(--clr-text-development)',
  },
  marketing: {
    taskBg: 'bg-(--clr-task-marketing)',
    tagBg: 'bg-(--clr-tag-marketing)',
    text: 'text-(--clr-text-marketing)',
  },
}

export const TaskList = () => {
  const { tasks, addTask, removeTask } = useTasksContext()
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [isVisible, setIsVisible] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  async function handleClick() {
    const newTask: Task = {
      id: makeId(),
      title:
        'New Task  aosejfoiasenfoasineoifns w Task  aosejf w Task  aosejf w Task  aosejf w Task  aosejf w Task  aosejf',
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
      {/*//@Error message */}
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
      {/* //@ tasks section */}
      <ul className="columns-[250px] gap-4">
        {tasks.map((task) => {
          const styles = tagStyles[task.tag]
          return (
            <li
              key={task.id}
              className={`mb-4 break-inside-avoid rounded-lg p-2 flex flex-col justify-between border border-(--clr-li-border) shadow-[1px_1px_0_var(--clr-li-border)] ${styles.taskBg}`}
            >
              <div className="actions-edit rounded-lg flex items-center justify-between">
                <p
                  className={`actions-text-tag text-[14px] ${styles.text ?? ''} ${styles.tagBg ?? ''} align-center border-(--clr-tag-${task.tag}) rounded-sm p-1`}
                >
                  #{capitalize(task.tag)}
                </p>
                <div className="actions-btns flex items-center gap-1">
                  <button>
                    <SquarePen size="20" />
                  </button>
                  <button onClick={() => handleRemove(task.id)}>
                    <X size="20px" />
                  </button>
                </div>
              </div>
              <div className="task-title py-4">{task.title}</div>
              <div className="team-time">
                <div className="time-due flex items-center gap-1">
                  <CalendarDays size="20px" />
                  <span className={styles.text}>
                    {getFutureDate(task.createdAt)}
                  </span>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
