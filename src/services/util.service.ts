import type { Task } from '../types/task.types'

export function makeId(length: number = 6): string {
  let txt = ''
  let possible =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

  for (let i = 0; i < length; i++) {
    txt += possible.charAt(Math.floor(Math.random() * possible.length))
  }

  return txt
}

export function getRandomIntInclusive(min: number, max: number): number {
  min = Math.ceil(min)
  max = Math.floor(max)
  return Math.floor(Math.random() * (max - min + 1)) + min //The maximum is inclusive and the minimum is inclusive
}

export function randomPastTime(): number {
  const HOUR = 1000 * 60 * 60
  const DAY = 1000 * 60 * 60 * 24
  const WEEK = 1000 * 60 * 60 * 24 * 7

  const pastTime = getRandomIntInclusive(HOUR, WEEK)
  return Date.now() - pastTime
}

export function debounce(func: Function, timeout = 300) {
  let timer: number
  return (...args: []) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      func.apply(this, args)
    }, timeout)
  }
}

export function getFutureDate(
  timestamp: number = Date.now(),
  days: number = 7,
): string {
  const date = new Date(timestamp)
  const day = date.getDate()

  const suffix =
    day >= 11 && day <= 13
      ? 'th'
      : { 1: 'st', 2: 'nd', 3: 'rd' }[day % 10] || 'th'

  const month = date.toLocaleString('en-US', { month: 'long' })

  const time = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })

  return `${month} ${day}${suffix} at ${time}`
}

export function saveToStorage(key: string, value: Task[]): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function loadFromStorage(key: string): Task[] | null {
  const data = localStorage.getItem(key)
  return data ? JSON.parse(data) : null
}
