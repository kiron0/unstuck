function solve(input: string) {
  const [[a, b, k], ...places] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const trees = places.slice(0, a)
  const poles = places.slice(a)

  return 0
}
