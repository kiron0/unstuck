function solve(input: string) {
  const [[n, first], values, after] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many stretches for this way")
  const chain: number[] = []
  for (let bead = first; bead !== 0; bead = after[bead - 1]) chain.push(bead)
  const stay: number[] = []
  for (let i = 0; i < n; ) {
    let sum = 0
    let end = 0
    for (let j = i; j < n; j++) {
      sum += values[chain[j] - 1]
      if (sum === 0) end = j + 1
    }
    if (end === 0) stay.push(chain[i])
    i = end === 0 ? i + 1 : end
  }
  return stay.length > 0 ? stay.join(" ") : "0"
}
