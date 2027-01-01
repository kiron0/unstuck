function solve(input: string) {
  const [[n, size], sacks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const extra = sacks.reduce((sum, apples) => (sum + apples) % size, 0)

  const last = new Map([[0, 0]])
  let total = 0
  let shortest = n
  sacks.forEach((apples, i) => {
    total = (total + apples) % size
    last.set(total, i + 1)
    const before = last.get((total - extra + size) % size)
    if (before !== undefined) shortest = Math.min(shortest, i + 1 - before)
  })

  return String(shortest < n ? shortest : -1)
}
