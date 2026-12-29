function solve(input: string) {
  const [[n, m], ...people] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14) throw new Error("Too many interpreters for this way")
  let best = Infinity
  for (let team = 0; team < 1 << n; team++) {
    const members = people.filter((_, i) => team & (1 << i))
    const languages = new Set(members.flatMap(([, , ...list]) => list))
    if (languages.size === m) best = Math.min(best, members.reduce((sum, [price]) => sum + price, 0))
  }
  return best === Infinity ? -1 : best
}
