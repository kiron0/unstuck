function solve(input: string) {
  const [n, k, x, ...prices] = input.trim().split(/\s+/).map(Number)

  const selections = (part: number[]) => {
    const list = [[0, 0]]
    for (const price of part) {
      for (let i = list.length - 1; i >= 0; i--) list.push([list[i][0] + price, list[i][1] + 1])
    }
    return list
  }

  const half = n >> 1
  const left = new Map<number, number>()
  for (const [sum, size] of selections(prices.slice(0, half))) {
    const key = sum * 64 + size
    left.set(key, (left.get(key) ?? 0) + 1)
  }

  let ways = 0
  for (const [sum, size] of selections(prices.slice(half))) {
    if (sum <= x && size <= k) ways += left.get((x - sum) * 64 + k - size) ?? 0
  }

  return ways
}
