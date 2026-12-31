function solve(input: string) {
  const [[n], ...cables] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const above = Array.from({ length: n + 1 }, (_, village) => village)
  const size = Array<number>(n + 1).fill(1)
  const prices = Array<number>(n + 1).fill(Infinity)
  const head = (village: number) => {
    while (above[village] !== village) village = above[village]
    return village
  }

  let total = 0
  for (const [a, b, price] of [...cables].sort((one, other) => one[2] - other[2])) {
    let [large, little] = [head(a), head(b)]
    if (large === little) continue
    if (size[large] < size[little]) [large, little] = [little, large]
    above[little] = large
    size[large] += size[little]
    prices[little] = price
    total += price
  }

  const largest = (a: number, b: number) => {
    let most = 0
    while (a !== b) {
      if (prices[a] > prices[b]) [a, b] = [b, a]
      most = prices[a]
      a = above[a]
    }
    return most
  }

  return cables.map(([a, b, price]) => total - largest(a, b) + price).join("\n")
}
