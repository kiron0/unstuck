function build(random, n, top) {
  const table = Array.from({ length: n }, () => Array(n).fill(0))
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) table[i][j] = table[j][i] = random(0, top)
  }
  return `${n}\n${table.map((row) => row.join(" ")).join("\n")}`
}

function small(random) {
  return build(random, 2 * random(1, 4), 9)
}

function large(random) {
  return build(random, 16, 1000)
}
