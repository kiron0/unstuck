function solve(input: string) {
  const [[, c], ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let best = new Int32Array(c * c).fill(-1e9)
  best[c - 1] = rows[0][0] + rows[0][c - 1]

  for (const trees of rows.slice(1)) {
    const next = new Int32Array(c * c)
    for (let a = 0; a < c; a++) {
      for (let b = 0; b < c; b++) {
        let most = -1e9
        for (let i = Math.max(0, a - 1); i <= Math.min(c - 1, a + 1); i++) {
          for (let j = Math.max(0, b - 1); j <= Math.min(c - 1, b + 1); j++) most = Math.max(most, best[i * c + j])
        }
        const fruit = a === b ? trees[a] : trees[a] + trees[b]
        next[a * c + b] = most + fruit
      }
    }
    best = next
  }

  return best.reduce((one, other) => Math.max(one, other))
}
