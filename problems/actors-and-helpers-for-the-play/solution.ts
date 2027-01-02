function solve(input: string) {
  const [[, p, k], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const people = lines.map(([help, ...roles]) => ({ help, roles })).sort((a, b) => b.help - a.help)
  const sets = 2 ** p
  const size = Array.from({ length: sets }, (_, set) => set.toString(2).replaceAll("0", "").length)
  const best = new Array<number>(sets).fill(-Infinity)
  best[0] = 0
  people.forEach((person, i) => {
    for (let set = sets - 1; set >= 0; set--) {
      const helps = i - size[set] < k ? person.help : 0
      let total = best[set] + helps
      for (let role = 0; role < p; role++) {
        if (set & (1 << role)) total = Math.max(total, best[set ^ (1 << role)] + person.roles[role])
      }
      best[set] = total
    }
  })
  return best[sets - 1]
}
