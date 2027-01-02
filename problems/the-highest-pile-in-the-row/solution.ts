function stonesOnOneSide(first: number, piles: number) {
  if (first < piles) return (first * (first + 1)) / 2 + (piles - first)
  const last = first - piles + 1
  return (piles * (first + last)) / 2
}

function solve(input: string) {
  const [n, k, stones] = input.trim().split(" ").map(Number)
  let works = 1
  let tooHigh = stones + 1
  while (tooHigh - works > 1) {
    const height = Math.floor((works + tooHigh) / 2)
    const needed = height + stonesOnOneSide(height - 1, k - 1) + stonesOnOneSide(height - 1, n - k)
    if (needed <= stones) works = height
    else tooHigh = height
  }
  return works
}
