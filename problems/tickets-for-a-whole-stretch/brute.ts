function solve(input: string) {
  const [[n, q, start], ...tickets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 50000) throw new Error("Too many links for this way")
  const prices = Array.from({ length: n + 1 }, () => Infinity)
  prices[start] = 0
  for (let changed = true; changed; ) {
    changed = false
    for (const [form, town, left, right, price] of tickets) {
      for (let other = left; other <= right; other++) {
        const [from, to] = form === 1 ? [town, other] : [other, town]
        if (prices[from] + price >= prices[to]) continue
        prices[to] = prices[from] + price
        changed = true
      }
    }
  }
  return prices.slice(1).map((price) => (price === Infinity ? -1 : price)).join(" ")
}
