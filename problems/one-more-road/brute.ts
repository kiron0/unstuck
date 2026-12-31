function solve(input: string) {
  const [[n, m], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * n * m * m > 3000000) throw new Error("Too many villages for this way")
  const joined = (list: number[][]) => {
    const reached = new Set([1])
    for (let before = 0; before < reached.size;) {
      before = reached.size
      for (const [a, b] of list) {
        if (reached.has(a)) reached.add(b)
        if (reached.has(b)) reached.add(a)
      }
    }
    return reached.size === n
  }
  const weak = (extra: number[][]) => roads.filter((_, i) => !joined([...roads.filter((__, j) => j !== i), ...extra])).length
  let best = Infinity
  for (let a = 1; a <= n; a++) for (let b = 1; b < a; b++) best = Math.min(best, weak([[a, b]]))
  return `${weak([])} ${best}`
}
