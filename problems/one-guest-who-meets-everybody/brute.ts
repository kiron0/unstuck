function solve(input: string) {
  const [[n], ...stays] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many pairs for this way")
  const met = stays.map(([from, to]) => stays.filter(([a, b]) => a <= to && from <= b).length)
  return n - Math.max(...met)
}
