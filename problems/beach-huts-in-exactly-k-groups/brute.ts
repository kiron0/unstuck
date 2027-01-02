function solve(input: string) {
  const [[n, c, k], colours, ...prices] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (c ** colours.filter((colour) => colour === 0).length > 300000) throw new Error("Too many ways to paint")
  let best = Infinity
  function paint(hut: number, last: number, groups: number, price: number) {
    if (hut === n) {
      if (groups === k) best = Math.min(best, price)
      return
    }
    for (let colour = 1; colour <= c; colour++) {
      if (colours[hut] !== 0 && colours[hut] !== colour) continue
      const extra = colours[hut] === 0 ? prices[hut][colour - 1] : 0
      paint(hut + 1, colour, groups + (colour === last ? 0 : 1), price + extra)
    }
  }
  paint(0, 0, 0, 0)
  return best === Infinity ? -1 : best
}
