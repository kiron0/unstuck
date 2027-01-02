function solve(input: string) {
  const bowls = input.trim().split("\n")[1].split(" ").map(Number)
  const smallest = bowls.reduce((a, b) => Math.min(a, b))
  const smallestBowls = bowls.filter((cherries) => cherries === smallest).length
  return smallestBowls <= bowls.length / 2 ? 1 : 2
}
