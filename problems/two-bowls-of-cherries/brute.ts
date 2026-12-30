function solve(input: string) {
  const [, ...games] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const most = games.reduce((top, game) => Math.max(top, ...game), 0)
  if (most > 300) throw new Error("Too many cherries for this way")
  const wins = Array.from({ length: most + 1 }, () => Array<boolean>(most + 1).fill(false))
  for (let sum = 2; sum <= 2 * most; sum++) {
    for (let small = Math.max(1, sum - most); 2 * small <= sum; small++) {
      const large = sum - small
      for (let rest = large - small; rest >= 0; rest -= small) {
        if (rest === 0 || !wins[small][rest]) wins[small][large] = wins[large][small] = true
      }
    }
  }
  return games.map(([one, other]) => (wins[one][other] ? "first" : "second")).join("\n")
}
