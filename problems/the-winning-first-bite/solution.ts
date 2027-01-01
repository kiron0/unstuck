function solve(input: string) {
  const [[n], plates] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const total = plates.reduce((a, b) => a ^ b, 0)

  for (let i = 0; i < n; i++) {
    const biscuits = plates[i]
    if ((biscuits ^ total) < biscuits) return `${i + 1} ${biscuits - (biscuits ^ total)}`
  }

  return "-1"
}
