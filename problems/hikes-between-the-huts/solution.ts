function solve(input: string) {
  const [[n], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const near: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of lines.slice(0, n - 1)) {
    near[a].push(b)
    near[b].push(a)
  }

  const up = [new Int32Array(n + 1)]
  const depth = new Int32Array(n + 1)
  const order = [1]
  depth[1] = 1
  for (const hut of order) {
    for (const next of near[hut]) {
      if (next === up[0][hut]) continue
      up[0][next] = hut
      depth[next] = depth[hut] + 1
      order.push(next)
    }
  }
  while (2 ** up.length < n) {
    const last = up[up.length - 1]
    up.push(last.map((hut) => last[hut]))
  }

  const meeting = (one: number, other: number) => {
    let [a, b] = depth[one] > depth[other] ? [one, other] : [other, one]
    for (let i = up.length - 1; i >= 0; i--) if (depth[a] - 2 ** i >= depth[b]) a = up[i][a]
    for (let i = up.length - 1; i >= 0; i--) {
      if (up[i][a] === up[i][b]) continue
      a = up[i][a]
      b = up[i][b]
    }
    return a === b ? a : up[0][a]
  }

  const groups = new Int32Array(n + 1)
  for (const [a, b] of lines.slice(n - 1)) {
    const turn = meeting(a, b)
    groups[a]++
    groups[b]++
    groups[turn]--
    groups[up[0][turn]]--
  }
  for (const hut of order.reverse()) groups[up[0][hut]] += groups[hut]
  return groups.subarray(1).join(" ")
}
