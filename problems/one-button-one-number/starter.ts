function solve(input: string) {
  const [, ...machines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  return machines.map(([p, a, b]) => -1).join("\n")
}
