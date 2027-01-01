function solve(input: string) {
  const [[n, , start, goal, rides], ...buses] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let before = new Array<number>(n + 1).fill(Infinity)
  before[start] = 0
  for (let ride = 0; ride < rides; ride++) {
    const now = [...before]
    for (const [a, b, price] of buses) {
      now[b] = Math.min(now[b], before[a] + price)
    }
    before = now
  }

  return String(before[goal] === Infinity ? -1 : before[goal])
}
