import { useTasksContext } from '../hooks/useTasksContext'

import { makeId } from '../services/util.service'

import type { Task } from '../types/task.types'

export const TaskList = () => {
  const context = useTasksContext()
  const { tasks, addTask, removeTask } = context

  async function handleClick() {
    const newTask: Task = {
      id: makeId(),
      title: 'New Task',
      desc: 'The harder the easier',
      status: 'todo',
      createdAt: new Date(),
      createdBy: 'Joe Doe',
      priority: 'low',
      tag: 'personal',
      type: 'feature',
    }
    await addTask(newTask)
  }

  async function handleRemove(id: string) {
    await removeTask(id)
  }
  return (
    <div>
      <ul>
        {tasks.map((task) => {
          return (
            <li key={task.id}>
              {task.id}{' '}
              <button
                style={{ color: 'red', cursor: 'pointer' }}
                onClick={() => handleRemove(task.id)}
              >
                x
              </button>
            </li>
          )
        })}
      </ul>
      <button onClick={handleClick}>click me</button>
    </div>
  )
}
