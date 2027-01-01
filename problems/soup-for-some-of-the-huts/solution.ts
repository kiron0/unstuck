function solve(input: string) {
  const [[n], guests, ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const near: number[][][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b, length] of paths) {
    near[a].push([b, length])
    near[b].push([a, length])
  }
  const soup = new Array<boolean>(n + 1).fill(false)
  for (const hut of guests) soup[hut] = true

  const depth = new Array<number>(n + 1).fill(0)
  const from = new Array<number>(n + 1).fill(0)
  const list = [1]
  let farthest = 0
  for (const hut of list) {
    if (soup[hut]) farthest = Math.max(farthest, depth[hut])
    for (const [other, length] of near[hut]) {
      if (other === from[hut]) continue
      from[other] = hut
      depth[other] = depth[hut] + length
      list.push(other)
    }
  }

  let needed = 0
  for (const hut of list.reverse()) {
    if (!soup[hut] || hut === 1) continue
    needed += depth[hut] - depth[from[hut]]
    soup[from[hut]] = true
  }

  return String(2 * needed - farthest)
}
