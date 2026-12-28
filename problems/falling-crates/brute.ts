function solve(input: string) {
  const [[, w], ...crates] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const floor = Array<number>(w + 1).fill(0)
  return crates
    .map(([a, b, h]) => {
      const top = Math.max(...floor.slice(a, b + 1)) + h
      floor.fill(top, a, b + 1)
      return top
    })
    .join("\n")
}
