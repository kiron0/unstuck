function solve(input: string) {
  const wishes = input.trim()
  const n = wishes.length
  const sea: number[] = []
  const mountains: number[] = []
  for (let i = 0; i < n; i++) (wishes[i] === "S" ? sea : mountains).push(i)

  let front = 0
  while (front < sea.length && front < mountains.length) {
    const one = sea[front]
    const other = mountains[front]
    front++
    ;(one < other ? sea : mountains).push(Math.min(one, other) + n)
  }

  return front < sea.length ? "sea" : "mountains"
}
