function solve(input: string) {
  const [[n], arrows, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const next = Int32Array.from([0, ...arrows])

  const coming = new Int32Array(n + 1)
  for (const stone of arrows) coming[stone]++
  const peeled: number[] = []
  for (let stone = 1; stone <= n; stone++) if (coming[stone] === 0) peeled.push(stone)
  for (const stone of peeled) {
    if (--coming[next[stone]] === 0) peeled.push(next[stone])
  }

  const ring = new Int32Array(n + 1).fill(-1)
  const place = new Int32Array(n + 1)
  const entry = new Int32Array(n + 1)
  const depth = new Int32Array(n + 1)
  const rings: number[] = []
  for (let start = 1; start <= n; start++) {
    if (coming[start] === 0 || ring[start] >= 0) continue
    let length = 0
    for (let stone = start; ring[stone] < 0; stone = next[stone]) {
      ring[stone] = rings.length
      place[stone] = length++
      entry[stone] = stone
    }
    rings.push(length)
  }
  for (const stone of peeled.reverse()) {
    ring[stone] = ring[next[stone]]
    entry[stone] = entry[next[stone]]
    depth[stone] = depth[next[stone]] + 1
  }

  const jumps = [next]
  while (2 ** jumps.length < n) {
    const last = jumps[jumps.length - 1]
    jumps.push(last.map((stone) => last[stone]))
  }

  const count = (a: number, b: number) => {
    if (ring[a] !== ring[b]) return -1
    if (depth[b] === 0) {
      return depth[a] + ((place[b] - place[entry[a]] + rings[ring[b]]) % rings[ring[b]])
    }

    const steps = depth[a] - depth[b]
    if (steps < 0) return -1
    for (let i = 0; steps >> i > 0; i++) {
      if ((steps >> i) & 1) a = jumps[i][a]
    }
    return a === b ? steps : -1
  }

  return questions.map(([a, b]) => count(a, b)).join("\n")
}
