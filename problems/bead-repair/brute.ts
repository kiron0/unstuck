function solve(input: string) {
  const [prices, old, wanted] = input.trim().split("\n")
  const [add, remove, swap] = prices.split(" ").map(Number)
  let best = Infinity
  const pick = (from: number, to: number, kept: number, spent: number) => {
    best = Math.min(best, spent + (old.length - kept) * remove + (wanted.length - kept) * add)
    for (let i = from; i < old.length; i++) {
      for (let j = to; j < wanted.length; j++) pick(i + 1, j + 1, kept + 1, spent + (old[i] === wanted[j] ? 0 : swap))
    }
  }
  pick(0, 0, 0, 0)
  return best
}
