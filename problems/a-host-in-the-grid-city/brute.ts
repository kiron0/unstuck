function solve(input: string) {
  const [[n], ...homes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many homes for this way")
  const walks = homes.map(([x, y]) => Math.max(...homes.map(([a, b]) => Math.abs(a - x) + Math.abs(b - y))))
  const best = Math.min(...walks)
  return `${walks.indexOf(best) + 1} ${best}`
}
