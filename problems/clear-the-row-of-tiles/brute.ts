function solve(input: string) {
  const [[n], tiles] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14) throw new Error("Too many tiles for this way")
  const known = new Map<string, number>()
  const play = (row: number[]): number => {
    if (!row.length) return 0
    const key = row.join(" ")
    const old = known.get(key)
    if (old !== undefined) return old
    let best = 0
    for (let start = 0; start < row.length; ) {
      let end = start
      while (end < row.length && row[end] === row[start]) end++
      best = Math.max(best, (end - start) ** 2 + play([...row.slice(0, start), ...row.slice(end)]))
      start = end
    }
    known.set(key, best)
    return best
  }
  return play(tiles)
}
