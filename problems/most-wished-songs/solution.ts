function solve(input: string) {
  const [first, ...songs] = input.trim().split("\n")
  const [n, k] = first.split(" ").map(Number)
  const wishes = new Map<string, number>()
  for (const song of songs) wishes.set(song, (wishes.get(song) ?? 0) + 1)

  const boxes: string[][] = Array.from({ length: n + 1 }, () => [])
  for (const song of [...wishes.keys()].sort()) boxes[wishes.get(song)!].push(song)

  const best: string[] = []
  for (let times = n; best.length < k; times--) {
    for (const song of boxes[times]) if (best.length < k) best.push(`${song} ${times}`)
  }
  return best.join("\n")
}
