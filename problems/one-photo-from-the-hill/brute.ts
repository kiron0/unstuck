function solve(input: string) {
  const [[n], ...towers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many towers for this way")
  let best = 0
  for (const [x, y] of towers) {
    let count = 0
    for (const [a, b] of towers) {
      const ahead = x * a + y * b
      const left = -y * a + x * b
      if (ahead >= 0 && left >= 0) count++
    }
    best = Math.max(best, count)
  }
  return best
}
