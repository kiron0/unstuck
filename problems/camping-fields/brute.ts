function solve(input: string) {
  const [, second, ...events] = input.trim().split("\n")
  const free = second.split(" ").map(Number)
  const stays: number[][] = []
  const answers: number[] = []
  for (const event of events) {
    const value = Number(event.slice(2))
    if (event[0] === "-") {
      const [field, group] = stays[value - 1]
      free[field] += group
    } else {
      const field = free.findIndex((places) => places >= value)
      if (field >= 0) free[field] -= value
      stays.push([field, value])
      answers.push(field + 1)
    }
  }
  return answers.join("\n")
}
