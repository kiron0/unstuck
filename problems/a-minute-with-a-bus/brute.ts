function solve(input: string) {
  const [n, a, b, c] = input.trim().split(" ").map(Number)
  if (n > 1000000) throw new Error("Too many buses for this way")
  const next = [a, b, c]
  let minute = 0
  for (let i = 0; i < n; i++) {
    minute = Math.min(...next)
    for (const [line, every] of [a, b, c].entries()) {
      if (next[line] === minute) next[line] += every
    }
  }
  return minute
}
