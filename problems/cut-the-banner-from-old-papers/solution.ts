function solve(input: string) {
  const [, word, ...papers] = input.trim().split("\n")
  const banner = [...word]
  const full = 2 ** banner.length - 1

  const fewest = new Array<number>(full + 1).fill(Infinity)
  fewest[0] = 0
  for (let set = 0; set < full; set++) {
    if (fewest[set] === Infinity) continue
    const missing = banner.find((_, i) => !((set >> i) & 1))!
    for (const paper of papers) {
      if (!paper.includes(missing)) continue
      let next = set
      for (const letter of paper) {
        const place = banner.findIndex((wanted, i) => wanted === letter && !((next >> i) & 1))
        if (place >= 0) next |= 1 << place
      }
      fewest[next] = Math.min(fewest[next], fewest[set] + 1)
    }
  }

  return String(fewest[full] === Infinity ? -1 : fewest[full])
}
