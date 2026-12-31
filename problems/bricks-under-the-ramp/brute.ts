function solve(input: string) {
  const [, ...ramps] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (ramps.reduce((sum, [n]) => sum + n, 0) > 2000000) throw new Error("The ramps are too long for this way")
  return ramps
    .map(([n, m, a, b]) => {
      let total = 0
      for (let i = 0; i < n; i++) total += Math.floor((a * i + b) / m)
      return total
    })
    .join("\n")
}
