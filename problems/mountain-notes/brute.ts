function solve(input: string) {
  const [start, ...events] = input.trim().split("\n")
  const n = Number(start.split(" ")[0])
  if (n > 2000 || events.length > 2000) throw new Error("Too many notes for this way")
  const lines = Array.from({ length: n + 1 }, () => [] as number[][])
  const answers: (string | number)[] = []
  for (const event of events) {
    const [kind, ...rest] = event.split(" ")
    const [a, b, d] = rest.map(Number)
    const heights = new Map([[a, 0]])
    for (const [hut, height] of heights) for (const [next, gap] of lines[hut]) if (!heights.has(next)) heights.set(next, height + gap)
    const known = heights.get(b)
    if (kind === "?") answers.push(known ?? "unknown")
    else if (known === undefined) {
      lines[a].push([b, d])
      lines[b].push([a, -d])
    } else if (known !== d) answers.push("wrong")
  }
  return answers.join("\n")
}
