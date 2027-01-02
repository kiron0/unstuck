function solve(input: string) {
  const [[a, b, k], ...places] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (a > 6 || b > 6) throw new Error("Too many plans for this way")
  const trees = places.slice(0, a)
  const poles = places.slice(a)
  let best = Infinity
  function choose(tree: number, used: number[], longest: number) {
    if (used.length === k) best = Math.min(best, longest)
    if (tree === a || used.length === k) return
    choose(tree + 1, used, longest)
    poles.forEach(([u, v], pole) => {
      if (!used.includes(pole)) choose(tree + 1, [...used, pole], Math.max(longest, (trees[tree][0] - u) ** 2 + (trees[tree][1] - v) ** 2))
    })
  }
  choose(0, [], 0)
  return best
}
