function solve(input: string) {
  const [n, m, ...pairs] = input.trim().split(/\s+/).map(Number)
  const quarrels: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let i = 0; i < 2 * m; i += 2) {
    quarrels[pairs[i]].push(pairs[i + 1])
    quarrels[pairs[i + 1]].push(pairs[i])
  }

  const side = new Int8Array(n + 1).fill(-1)
  let old = 0
  for (let first = 1; first <= n; first++) {
    if (side[first] >= 0) continue
    side[first] = 0
    const sides = [0, 0]
    const group = [first]
    for (const child of group) {
      sides[side[child]]++
      for (const other of quarrels[child]) {
        if (side[other] === side[child]) return -1
        if (side[other] >= 0) continue
        side[other] = 1 - side[child]
        group.push(other)
      }
    }
    old += Math.min(...sides)
  }

  return old
}
