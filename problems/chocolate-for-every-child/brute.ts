function solve(input: string) {
  const [[n, m], boxes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 16) throw new Error("Too many boxes for this way")
  let sums = [0]
  for (const box of boxes) sums = [...sums, ...sums.map((sum) => sum + box)]
  return String(sums.filter((sum) => sum % m === 0).reduce((best, sum) => Math.max(best, sum), 0))
}
