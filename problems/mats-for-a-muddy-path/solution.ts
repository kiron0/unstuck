function solve(input: string) {
  const [first, path] = input.trim().split("\n")
  const [n, k, l] = first.split(" ").map(Number)
  const muddy = new Int32Array(n + 1)
  for (let i = 0; i < n; i++) muddy[i + 1] = muddy[i] + (path[i] === "#" ? 1 : 0)

  const scores = new Int32Array(n + 1)
  const used = new Int32Array(n + 1)
  const walk = (price: number) => {
    for (let i = 1; i <= n; i++) {
      const start = Math.max(0, i - l)
      const score = scores[start] + muddy[i] - muddy[start] - price
      const mats = used[start] + 1
      const better = score > scores[i - 1] || (score === scores[i - 1] && mats < used[i - 1])
      scores[i] = better ? score : scores[i - 1]
      used[i] = better ? mats : used[i - 1]
    }
    return { score: scores[n], mats: used[n] }
  }

  let low = 0
  let high = l
  while (low < high) {
    const middle = (low + high) >> 1
    if (walk(middle).mats <= k) high = middle
    else low = middle + 1
  }

  const price = low
  const best = walk(price)
  return best.score + price * k
}
