function solve(input: string) {
  const [, ...doors] = input.trim().split(/\s+/).map(Number)
  let best = 1
  let worst = 1
  let record = -Infinity

  for (const door of doors) {
    const ends = [door, best * door, worst * door]
    best = Math.max(...ends)
    worst = Math.min(...ends)
    record = Math.max(record, best)
  }

  return `${record}`
}
