export interface Task {
  id: number
  title: string
  desc: string
  status: string
  createdAt: Date
  createdBy: string
  priority: string
  tag: string
  type: string
  effort?: string
  updatedAt?: Date
}
