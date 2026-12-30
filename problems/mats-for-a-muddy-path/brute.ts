function solve(input: string) {
  const [first, path] = input.trim().split("\n")
  const [n, k, l] = first.split(" ").map(Number)
  if (n * k > 1000000) throw new Error("Too many mats for this way")
  let best = new Array<number>(n + 1).fill(0)
  for (let mat = 0; mat < k; mat++) {
    const more = [0]
    for (let i = 1; i <= n; i++) {
      const start = Math.max(0, i - l)
      const covered = path.slice(start, i).split("#").length - 1
      more.push(Math.max(more[i - 1], best[i], best[start] + covered))
    }
    best = more
  }
  return best[n]
}
