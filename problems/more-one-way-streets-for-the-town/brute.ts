function solve(input: string) {
  const [[n], ...streets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 5) throw new Error("Too many new streets for this way")
  const all = (1 << n) - 1
  const reach = new Array<number>(n).fill(0)
  for (const [a, b] of streets) reach[a - 1] |= 1 << (b - 1)
  const pairs = Array.from({ length: n * n }, (_, i) => [Math.floor(i / n), i % n]).filter(
    ([a, b]) => a !== b && !((reach[a] >> b) & 1),
  )

  function connected() {
    for (const start of reach.keys()) {
      let seen = 1 << start
      for (let round = 0; round < n; round++) {
        for (let place = 0; place < n; place++) if ((seen >> place) & 1) seen |= reach[place]
      }
      if (seen !== all) return false
    }
    return true
  }

  function possible(from: number, count: number): boolean {
    if (count === 0) return connected()
    for (let i = from; i < pairs.length; i++) {
      const [a, b] = pairs[i]
      reach[a] |= 1 << b
      const works = possible(i + 1, count - 1)
      reach[a] &= ~(1 << b)
      if (works) return true
    }
    return false
  }

  let count = 0
  while (!possible(0, count)) count++
  return count
}
