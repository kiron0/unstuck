function solve(input: string) {
  const [[n, m], ...trails] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * (n + m) > 4000000) throw new Error("Too many huts for this way")
  const next: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [from, to] of trails) next[from].push(to)
  const reach = (start: number) => {
    const seen = new Set<number>()
    const open = [...next[start]]
    while (open.length) {
      const hut = open.pop()!
      if (seen.has(hut)) continue
      seen.add(hut)
      open.push(...next[hut])
    }
    return seen
  }
  const all = next.map((_, hut) => reach(hut))
  const calm: number[] = []
  for (let hut = 1; hut <= n; hut++) if (![hut, ...all[hut]].some((other) => all[other].has(other))) calm.push(hut)
  return calm.length ? `${calm.length}\n${calm.join(" ")}` : "0"
}
