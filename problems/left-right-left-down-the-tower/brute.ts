function solve(input: string) {
  const [[n], ...platforms] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many walks for this way")
  let best = 0
  for (let start = 1; start <= n; start++) {
    for (const side of [0, 1]) {
      let platform = start
      let ladders = 0
      while (platforms[platform - 1][(side + ladders) % 2] !== 0) {
        platform = platforms[platform - 1][(side + ladders) % 2]
        ladders++
      }
      best = Math.max(best, ladders)
    }
  }
  return best
}
