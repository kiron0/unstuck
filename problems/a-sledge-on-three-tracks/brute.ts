function solve(input: string) {
  const [[n], rocks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 10) throw new Error("Too many ways for this way")

  function fewest(place: number, track: number): number {
    if (place === n) return 0
    let best = Infinity
    for (const next of [1, 2, 3]) {
      if (place > 0 && rocks[place - 1] === next) continue
      if (rocks[place] === next) continue
      best = Math.min(best, Number(next !== track) + fewest(place + 1, next))
    }
    return best
  }

  return fewest(0, 2)
}
