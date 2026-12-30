function solve(input: string) {
  const [[n, q], depths, ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 2000000) throw new Error("Too many huts for this way")
  const near: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of lines.slice(0, n - 1)) {
    near[a].push(b)
    near[b].push(a)
  }
  const answers: number[] = []
  for (const [kind, a, b] of lines.slice(n - 1)) {
    if (kind === 1) {
      depths[a - 1] = b
      continue
    }
    const from = new Map([[a, 0]])
    for (const hut of from.keys()) for (const next of near[hut]) if (!from.has(next)) from.set(next, hut)
    let most = 0
    for (let hut = b; hut; hut = from.get(hut)!) most = Math.max(most, depths[hut - 1])
    answers.push(most)
  }
  return answers.join("\n")
}
