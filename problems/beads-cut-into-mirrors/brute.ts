function solve(input: string) {
  const beads = input.trim()
  const ways: string[] = []
  for (let cuts = 2 ** (beads.length - 1) - 1; cuts >= 0; cuts--) {
    let way = ""
    for (let i = 0; i < beads.length; i++) {
      way += beads[i]
      if ((cuts >> (beads.length - 2 - i)) & 1 && i < beads.length - 1) way += " "
    }
    const good = way.split(" ").every((piece) => {
      for (let i = 0; i < piece.length; i++) if (piece[i] !== piece[piece.length - 1 - i]) return false
      return true
    })
    if (good) ways.push(way)
  }
  return [ways.length, ...ways].join("\n")
}
