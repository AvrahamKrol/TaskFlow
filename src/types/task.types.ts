export interface Task {
  id: string
  title: string
  desc: string
  status: TaskStatus
  createdAt: number
  createdBy: string
  priority: TaskPriority
  tag: TaskTag
  type: TaskType
  effort?: string
  updatedAt?: Date
}

export type TaskStatus = 'todo' | 'in-progress' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'
export type TaskType = 'feature' | 'bug' | 'improvement'
export type TaskTag = 'marketing' | 'development' | 'personal'
