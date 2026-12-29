function solve(input: string) {
  const [n, ...line] = input.trim().split(/\s+/).map(Number)

  const tree = new Int32Array(n + 1)
  let swaps = 0
  for (let i = 0; i < n; i++) {
    let shorter = 0
    for (let at = line[i]; at > 0; at -= at & -at) shorter += tree[at]
    swaps += i - shorter
    for (let at = line[i]; at <= n; at += at & -at) tree[at]++
  }

  let best = Infinity
  let moves = 0
  for (let i = 0; i < n; i++) {
    if (swaps < best) {
      best = swaps
      moves = i
    }
    swaps += n + 1 - 2 * line[i]
  }

  return `${best} ${moves}`
}
