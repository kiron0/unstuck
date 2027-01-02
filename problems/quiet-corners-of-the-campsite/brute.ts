function solve(input: string) {
  const [[n, p], ...ranges] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const choices = ranges.reduce((product, [a, b]) => product * (b - a + 1), 1)
  if (choices > 100000) throw new Error("Too many choices for this way")
  const tents = new Array<number>(p + 1).fill(0)
  function lowest(tent: number): number {
    if (tent === n) return tents.reduce((noise, count) => noise + count * count, 0)
    let best = Infinity
    const [from, to] = ranges[tent]
    for (let place = from; place <= to; place++) {
      tents[place]++
      best = Math.min(best, lowest(tent + 1))
      tents[place]--
    }
    return best
  }
  return lowest(0)
}
