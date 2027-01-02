function solve(input: string) {
  const [[n], planks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let limit = planks[n - 1]
  let cuts = 0
  for (let i = n - 2; i >= 0; i--) {
    const pieces = Math.ceil(planks[i] / limit)
    cuts += pieces - 1
    limit = Math.floor(planks[i] / pieces)
  }
  return cuts
}
