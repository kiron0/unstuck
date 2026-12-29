function solve(input: string) {
  const [text, , ...words] = input.trim().split("\n")
  if (text.length > 16) throw new Error("Too many letters for this way")
  const list = new Set(words)
  const readings = new Map<number, number>()
  for (let cuts = 0; cuts < 2 ** (text.length - 1); cuts++) {
    const pieces = [""]
    for (let i = 0; i < text.length; i++) {
      pieces[pieces.length - 1] += text[i]
      if ((cuts >> i) & 1) pieces.push("")
    }
    if (pieces.every((piece) => list.has(piece))) readings.set(pieces.length, (readings.get(pieces.length) ?? 0) + 1)
  }
  if (!readings.size) return -1
  const fewest = Math.min(...readings.keys())
  return `${fewest} ${readings.get(fewest)}`
}
