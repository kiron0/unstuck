function solve(input: string) {
  const [[n], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let worst = 0
  roads.forEach((closed) => {
    const group = Array.from({ length: n }, (_, town) => town)
    for (const road of roads) {
      if (road === closed) continue
      const [from, to] = [group[road[0] - 1], group[road[1] - 1]]
      group.forEach((g, town) => {
        if (g === from) group[town] = to
      })
    }
    let pairs = 0
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (group[a] !== group[b]) pairs++
    worst = Math.max(worst, pairs)
  })
  return worst
}
