function solve(input: string) {
  const [[n, m], ...people] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const speaks = people.map(([, , ...languages]) => languages.reduce((set, language) => set | (1 << (language - 1)), 0))

  const full = 2 ** m - 1
  const best = Array<number>(full + 1).fill(Infinity)
  best[0] = 0
  for (let i = 0; i < n; i++) {
    for (let set = 0; set <= full; set++) {
      const joined = set | speaks[i]
      const price = best[set] + people[i][0]
      if (price < best[joined]) best[joined] = price
    }
  }

  return best[full] === Infinity ? -1 : best[full]
}
