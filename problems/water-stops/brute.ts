function solve(input: string) {
  const [[l, n], stops] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many stops for this way")
  return stops
    .map((_, i) => {
      const places = [0, ...stops.slice(0, i + 1), l].sort((one, other) => one - other)
      const gaps = places.slice(1).map((place, j) => place - places[j])
      const longest = Math.max(...gaps)
      return `${longest} ${gaps.filter((gap) => gap === longest).length}`
    })
    .join("\n")
}
