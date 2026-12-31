function solve(input: string) {
  const [, ...parties] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (parties.some(([n]) => n > 8) || parties.length > 100) throw new Error("Too many people for this way")
  const known = new Map<number, number[]>()
  const count = (n: number) => {
    const ways = new Array<number>(n + 1).fill(0)
    const taken = new Array<boolean>(n).fill(false)
    const take = (person: number, lucky: number) => {
      if (person === n) {
        ways[lucky]++
        return
      }
      for (let gift = 0; gift < n; gift++) {
        if (taken[gift]) continue
        taken[gift] = true
        take(person + 1, lucky + (gift === person ? 1 : 0))
        taken[gift] = false
      }
    }
    take(0, 0)
    return ways
  }
  return parties
    .map(([n, k]) => {
      const ways = known.get(n) ?? count(n)
      known.set(n, ways)
      return ways[k]
    })
    .join("\n")
}
