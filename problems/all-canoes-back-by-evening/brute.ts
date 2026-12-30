function solve(input: string) {
  const [size, book] = input.trim().split("\n")
  const [n, k] = size.split(" ").map(Number)
  if (n - k > 3000) throw new Error("Too many events for this way")
  let away = 0
  for (const letter of book) away += letter === "o" ? 1 : -1
  let ways = new Map([[away, 1]])
  for (let i = k; i < n; i++) {
    const next = new Map<number, number>()
    for (const [height, count] of ways) {
      for (const now of [height - 1, height + 1]) {
        if (now >= 0 && now <= n - i - 1) next.set(now, ((next.get(now) ?? 0) + count) % 1000000007)
      }
    }
    ways = next
  }
  return ways.get(0) ?? 0
}
