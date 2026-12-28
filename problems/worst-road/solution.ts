function solve(input: string) {
  const [n, m, ...ends] = input.trim().split(/\s+/).map(Number)
  const roads: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let road = 0; road < m; road++) {
    roads[ends[2 * road]].push(road)
    roads[ends[2 * road + 1]].push(road)
  }

  const visit = new Int32Array(n + 1)
  const back = new Int32Array(n + 1)
  const done = new Int32Array(n + 1)
  const size = new Int32Array(n + 1).fill(1)
  const arrived = new Int32Array(n + 1).fill(-1)
  const path = [1]
  let visits = 1
  visit[1] = back[1] = 1
  let worst = 0

  while (path.length) {
    const town = path[path.length - 1]
    const parent = path[path.length - 2]
    if (done[town] < roads[town].length) {
      const road = roads[town][done[town]++]
      const next = ends[2 * road] + ends[2 * road + 1] - town
      if (road === arrived[town]) continue
      if (visit[next]) {
        back[town] = Math.min(back[town], visit[next])
        continue
      }
      arrived[next] = road
      visit[next] = back[next] = ++visits
      path.push(next)
      continue
    }
    path.pop()
    if (!parent) continue
    size[parent] += size[town]
    back[parent] = Math.min(back[parent], back[town])
    if (back[town] > visit[parent]) worst = Math.max(worst, size[town] * (n - size[town]))
  }

  return worst
}
