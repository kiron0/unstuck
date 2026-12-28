function solve(input: string) {
  const [, minutes, first, second] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const shortest = (i: number, j: number): number => {
    if (i === first.length && j === second.length) return 0
    let best = Infinity
    if (i < first.length) best = Math.min(best, minutes[first[i] - 1] + shortest(i + 1, j))
    if (j < second.length) best = Math.min(best, minutes[second[j] - 1] + shortest(i, j + 1))
    if (i < first.length && first[i] === second[j]) best = Math.min(best, minutes[first[i] - 1] + shortest(i + 1, j + 1))
    return best
  }
  return shortest(0, 0)
}
