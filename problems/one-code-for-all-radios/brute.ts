function solve(input: string) {
  const [, radios] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const limit = radios.reduce((most, radio) => Math.max(most, radio), 1) * 2
  if (limit * radios.length > 2000000) throw new Error("Too many codes for this way")
  let best = Infinity
  for (let code = 0; code <= limit; code++) {
    best = Math.min(best, Math.max(...radios.map((radio) => radio ^ code)))
  }
  return best
}
