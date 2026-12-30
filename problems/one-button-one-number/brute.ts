function solve(input: string) {
  const [, ...machines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (machines.some(([p]) => p > 100000)) throw new Error("Too many presses for this way")
  return machines
    .map(([p, a, b]) => {
      let shown = 1
      for (let presses = 0; presses < p; presses++) {
        if (shown === b) return presses
        shown = (shown * a) % p
      }
      return -1
    })
    .join("\n")
}
