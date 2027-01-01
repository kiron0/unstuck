function solve(input: string) {
  const [, rocks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let lifts = [1, 0, 1]
  for (const rock of rocks) {
    if (rock > 0) lifts[rock - 1] = Infinity
    const best = Math.min(...lifts)
    lifts = lifts.map((count, track) => (track + 1 === rock ? count : Math.min(count, best + 1)))
  }
  return Math.min(...lifts)
}
