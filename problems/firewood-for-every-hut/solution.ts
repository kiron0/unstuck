function solve(input: string) {
  const [[n], have, need, ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const links: [number, number][][] = Array.from({ length: n }, () => [])
  for (const [a, b, length] of paths) {
    links[a - 1].push([b - 1, length])
    links[b - 1].push([a - 1, length])
  }

  const above = new Int32Array(n).fill(-1)
  const lengths = new Int32Array(n)
  const order = [0]
  for (const hut of order) {
    for (const [next, length] of links[hut]) {
      if (next === above[hut]) continue
      above[next] = hut
      lengths[next] = length
      order.push(next)
    }
  }

  const extra = have.map((baskets, hut) => baskets - need[hut])
  let total = 0
  for (const hut of order.reverse()) {
    total += lengths[hut] * Math.abs(extra[hut])
    if (above[hut] >= 0) extra[above[hut]] += extra[hut]
  }

  return String(total)
}
