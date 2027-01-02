function solve(input: string) {
  const [[n, c, k], colours, ...prices] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const empty = () => Array.from({ length: k + 1 }, () => new Array<number>(c + 1).fill(Infinity))
  let table = empty()
  table[0][0] = 0

  for (let hut = 0; hut < n; hut++) {
    const next = empty()
    for (let groups = 1; groups <= k; groups++) {
      let best = Infinity
      let second = Infinity
      let cheapest = -1
      table[groups - 1].forEach((price, colour) => {
        if (price < best) {
          second = best
          best = price
          cheapest = colour
        } else if (price < second) {
          second = price
        }
      })
      for (let colour = 1; colour <= c; colour++) {
        if (colours[hut] !== 0 && colours[hut] !== colour) continue
        const price = colours[hut] === 0 ? prices[hut][colour - 1] : 0
        const other = colour === cheapest ? second : best
        next[groups][colour] = price + Math.min(table[groups][colour], other)
      }
    }
    table = next
  }
  const answer = Math.min(...table[k])
  return answer === Infinity ? -1 : answer
}
