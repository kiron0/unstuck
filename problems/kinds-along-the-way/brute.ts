function solve(input: string) {
  const [[n, q], kinds, ...pairs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 5000000) throw new Error("Too many places for this way")
  const links: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of pairs.slice(0, n - 1)) {
    links[a].push(b)
    links[b].push(a)
  }
  const parent = new Array<number>(n + 1).fill(0)
  const depth = new Array<number>(n + 1).fill(0)
  const order = [1]
  for (const place of order) {
    for (const next of links[place]) {
      if (next === parent[place]) continue
      parent[next] = place
      depth[next] = depth[place] + 1
      order.push(next)
    }
  }
  return pairs.slice(n - 1).map(([start, end]) => {
    let a = start
    let b = end
    const seen = new Set<number>()
    while (a !== b) {
      if (depth[a] >= depth[b]) {
        seen.add(kinds[a - 1])
        a = parent[a]
      } else {
        seen.add(kinds[b - 1])
        b = parent[b]
      }
    }
    seen.add(kinds[a - 1])
    return seen.size
  }).join("\n")
}
