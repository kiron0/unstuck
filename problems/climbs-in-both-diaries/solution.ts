function solve(input: string) {
  const [[, m], first, second] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const length = new Int32Array(m)

  for (const height of first) {
    let best = 0
    for (let j = 0; j < m; j++) {
      const before = length[j]
      if (second[j] === height) length[j] = best + 1
      if (second[j] < height) best = Math.max(best, before)
    }
  }

  return String(Math.max(...length))
}
