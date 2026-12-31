function solve(input: string) {
  const [[n], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const links: [number, number][][] = Array.from({ length: n + 1 }, () => [])
  roads.forEach(([a, b], road) => {
    links[a].push([b, road])
    links[b].push([a, road])
  })

  const arrival = new Int32Array(n + 1).fill(-1)
  const above = new Int32Array(n + 1)
  const by = new Int32Array(n + 1).fill(-1)
  const used = new Int32Array(n + 1)
  const order = [1]
  const open = [1]
  arrival[1] = 0
  while (open.length) {
    const village = open[open.length - 1]
    if (used[village] === links[village].length) {
      open.pop()
      continue
    }
    const [next, road] = links[village][used[village]++]
    if (arrival[next] >= 0) continue
    arrival[next] = order.length
    above[next] = village
    by[next] = road
    order.push(next)
    open.push(next)
  }

  const lowest = new Int32Array(n + 1)
  const deepest = new Int32Array(n + 1)
  let weak = 0
  let longest = 0
  for (const village of order.reverse()) {
    lowest[village] = arrival[village]
    for (const [next, road] of links[village]) {
      if (road === by[village]) continue
      const reach = by[next] === road ? lowest[next] : arrival[next]
      lowest[village] = Math.min(lowest[village], reach)
    }
    if (village === 1) break

    const length = lowest[village] === arrival[village] ? 1 : 0
    const upper = above[village]
    const way = deepest[village] + length
    weak += length
    longest = Math.max(longest, deepest[upper] + way)
    deepest[upper] = Math.max(deepest[upper], way)
  }

  return `${weak} ${weak - longest}`
}
