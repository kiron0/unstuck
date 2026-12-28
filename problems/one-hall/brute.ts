function solve(input: string) {
  const [[n], ...requests] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 16) throw new Error("Too many requests for this way")
  let best = 0
  for (let set = 1; set < 2 ** n; set++) {
    const chosen = requests.filter((_, i) => (set >> i) & 1)
    if (chosen.every((one, i) => chosen.every((other, j) => i === j || one[1] < other[0] || other[1] < one[0]))) {
      best = Math.max(best, chosen.reduce((sum, [, , fee]) => sum + fee, 0))
    }
  }
  return best
}
