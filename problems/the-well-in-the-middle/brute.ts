function solve(input: string) {
  const [[n], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1000) throw new Error("Too many huts for this way")
  const reach = Array.from({ length: n }, (_, start) => {
    const away = new Map([[start + 1, 0]])
    for (const [hut, steps] of away) {
      for (const [a, b] of paths) {
        if (a === hut && !away.has(b)) away.set(b, steps + 1)
        if (b === hut && !away.has(a)) away.set(a, steps + 1)
      }
    }
    return Math.max(...away.values())
  })
  const best = Math.min(...reach)
  return `${best}\n${reach.flatMap((far, i) => (far === best ? [i + 1] : [])).join(" ")}`
}
