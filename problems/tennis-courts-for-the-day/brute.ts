function solve(input: string) {
  const [[n, k], ...groups] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 11) throw new Error("Too many groups for this way")
  let best = 0
  for (let choice = 0; choice < 2 ** n; choice++) {
    const chosen = groups.filter((_, i) => (choice >> i) & 1)
    const fits = chosen.every(([moment]) => chosen.filter(([start, end]) => start <= moment && moment < end).length <= k)
    if (fits) best = Math.max(best, chosen.length)
  }
  return best
}
