function solve(input: string) {
  const [[n, t], weights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 15) throw new Error("Too many people for this way")
  let groups = 0
  for (let choice = 1; choice < 2 ** n; choice++) {
    const group = weights.filter((_, i) => (choice >> i) & 1)
    if (Math.min(...group) + Math.max(...group) <= t) groups++
  }
  return groups
}
