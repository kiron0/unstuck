function solve(input: string) {
  const [[n, m], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 1000000) throw new Error("Too many hikes for this way")
  const near: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of lines.slice(0, n - 1)) {
    near[a].push(b)
    near[b].push(a)
  }
  const groups = new Array<number>(n).fill(0)
  for (const [start, end] of lines.slice(n - 1)) {
    const from = new Map([[end, 0]])
    for (const [hut] of from) for (const next of near[hut]) if (!from.has(next)) from.set(next, hut)
    for (let hut = start; hut; hut = from.get(hut)!) groups[hut - 1]++
  }
  return groups.join(" ")
}
