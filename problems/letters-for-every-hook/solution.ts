function solve(input: string) {
  const [, word, ...hooks] = input.trim().split("\n")
  const kinds = [..."abcdef"]
  const sets = Array.from({ length: 64 }, (_, set) => set)
  const toBits = (letters: string) => [...letters].reduce((bits, letter) => bits | (1 << kinds.indexOf(letter)), 0)
  const left = kinds.map((letter) => word.split(letter).length - 1)
  const masks = hooks.map(toBits)

  const spare = sets.map(() => 0)
  const amounts = sets.map(() => 0)
  for (const mask of masks) amounts[mask]++
  for (const set of sets) {
    for (const mask of sets) if (mask & set) spare[set] += amounts[mask]
    left.forEach((count, kind) => {
      if ((set >> kind) & 1) spare[set] -= count
    })
  }
  if (spare.some((count) => count < 0)) return "impossible"

  const losers = sets.map((mask) => kinds.map((_, kind) => sets.filter((set) => set & mask && !((set >> kind) & 1))))
  let result = ""
  for (const mask of masks) {
    const choice = kinds.findIndex((_, kind) => {
      const hurt = losers[mask][kind]
      return (mask >> kind) & 1 && left[kind] > 0 && hurt.every((set) => spare[set] > 0)
    })
    if (choice === -1) return "impossible"
    left[choice]--
    for (const set of losers[mask][choice]) spare[set]--
    result += kinds[choice]
  }
  return result
}
