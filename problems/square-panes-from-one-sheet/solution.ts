function solve(input: string) {
  const [a, b] = input.trim().split(" ").map(Number)
  const cuts = Array.from({ length: a + 1 }, () => new Int32Array(b + 1))

  for (let height = 1; height <= a; height++) {
    for (let width = 1; width <= b; width++) {
      if (height === width) continue
      let fewest = Infinity
      for (let cut = 1; 2 * cut <= width; cut++) {
        fewest = Math.min(fewest, cuts[height][cut] + cuts[height][width - cut] + 1)
      }
      for (let cut = 1; 2 * cut <= height; cut++) {
        fewest = Math.min(fewest, cuts[cut][width] + cuts[height - cut][width] + 1)
      }
      cuts[height][width] = fewest
    }
  }

  return String(cuts[a][b])
}
