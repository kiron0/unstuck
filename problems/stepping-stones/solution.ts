function solve(input: string) {
  const [n, ...stones] = input.trim().split(/\s+/).map(Number)

  let jumps = 0
  let end = 0
  let farthest = 0
  for (let stone = 0; stone < n - 1; stone++) {
    farthest = Math.max(farthest, stone + stones[stone])
    if (stone < end) continue
    if (farthest === stone) return -1
    jumps++
    end = farthest
  }

  return jumps
}
