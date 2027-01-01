function solve(input: string) {
  const [[n, total], ...acts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 9) throw new Error("Too many acts for this way")
  const used = new Set<number>()
  const count = (time: number, last: number): number => {
    if (time >= total) return time === total ? 1 : 0
    let ways = 0
    for (let i = 0; i < n; i++) {
      if (used.has(i) || acts[i][1] === last) continue
      used.add(i)
      ways += count(time + acts[i][0], acts[i][1])
      used.delete(i)
    }
    return ways
  }
  return String(count(0, 0) % 1000000007)
}
