function solve(input: string) {
  const [[, k], ...guests] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  guests.sort(([a, b], [c, d]) => a - b - (c - d))

  let total = 0
  guests.forEach(([coast, hills], i) => {
    total += i < k ? coast : hills
  })

  return String(total)
}
