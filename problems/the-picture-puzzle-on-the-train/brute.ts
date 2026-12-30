function solve(input: string) {
  const [q, ...trays] = input.trim().split("\n")
  if (Number(q) > 3) throw new Error("Too many trays for this way")
  const search = (start: string) => {
    let round = new Set([start])
    const seen = new Set(round)
    for (let steps = 0; round.size; steps++) {
      if (round.has("1234/5670")) return steps
      const next = new Set<string>()
      for (const tray of round) {
        for (const way of [/(\d)0/, /0(\d)/, /(\d)(....)0/, /0(....)(\d)/]) {
          const moved = tray.replace(way, (part) => part.at(-1) + part.slice(1, -1) + part[0])
          if (!seen.has(moved)) next.add(moved)
          seen.add(moved)
        }
      }
      round = next
    }
    return -1
  }
  return trays.map((tray) => search(tray.replaceAll(" ", "").replace(/^..../, "$&/"))).join("\n")
}
