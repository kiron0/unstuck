function solve(input: string) {
  const [[n], wins, ...games] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const canWin = (team: number) => {
    const best = wins[team] + games[team].reduce((sum, count) => sum + count, 0)
    const pairs: number[][] = []
    let results = 1
    for (let one = 0; one < n; one++) {
      for (let other = 0; other < one; other++) {
        if (one === team || other === team || !games[one][other]) continue
        pairs.push([one, other, games[one][other]])
        results *= games[one][other] + 1
      }
    }
    if (results > 300000) throw new Error("Too many results for this way")
    const play = (at: number, now: number[]): boolean => {
      if (at === pairs.length) return now.every((count, i) => i === team || count <= best)
      const [one, other, count] = pairs[at]
      for (let first = 0; first <= count; first++) {
        const next = [...now]
        next[one] += first
        next[other] += count - first
        if (play(at + 1, next)) return true
      }
      return false
    }
    return play(0, wins)
  }
  const teams = wins.flatMap((_, team) => (canWin(team) ? [team + 1] : []))
  return `${teams.length}\n${teams.join(" ")}`
}
