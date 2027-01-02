function solve(input: string) {
  const [[n], places, speeds] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many pairs for this way")
  let total = 0
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      const distance = places[i] - places[j]
      const change = speeds[i] - speeds[j]
      if (distance * change >= 0) total += Math.abs(distance)
    }
  }
  return total
}
