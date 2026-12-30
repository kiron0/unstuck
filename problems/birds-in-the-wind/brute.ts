function solve(input: string) {
  const [n, ...above] = input.trim().split(/\s+/).map(Number)
  if (n > 1500) throw new Error("Too many birds for this way")
  const texts = Array<string>(n + 1).fill("")
  for (let bird = n; bird >= 1; bird--) {
    const below = above.flatMap((top, i) => (top === bird ? [texts[i + 2]] : []))
    texts[bird] = `(${below.sort().join("")})`
  }
  const all = texts.slice(1)
  const counts = new Map<string, number>()
  for (const text of all) counts.set(text, (counts.get(text) ?? 0) + 1)
  const twice = all.filter((text) => counts.get(text)! > 1).map((text) => text.length / 2)
  return `${counts.size} ${Math.max(0, ...twice)}`
}
