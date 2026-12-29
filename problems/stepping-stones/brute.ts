function solve(input: string) {
  const [n, ...stones] = input.trim().split(/\s+/).map(Number)
  if (n > 2500) throw new Error("Too many stones for this way")
  const jumps = [0]
  for (let stone = 1; stone < n; stone++) {
    jumps[stone] = Infinity
    for (let before = 0; before < stone; before++) {
      if (before + stones[before] >= stone) jumps[stone] = Math.min(jumps[stone], jumps[before] + 1)
    }
  }
  return jumps[n - 1] === Infinity ? -1 : jumps[n - 1]
}
