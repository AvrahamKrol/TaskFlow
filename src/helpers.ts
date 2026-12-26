export function capitalize(word: string) {
  return word.charAt(0).toUpperCase() + word.slice(1)
}

export function DueTo(timestamp: number) {
  return timestamp + 7 * 24 * 60 * 60 * 1000
}
