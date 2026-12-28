function build(random: Random, n: number, top: number) {
  const table = Array.from({ length: n }, () => Array<number>(n).fill(0))
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) table[i][j] = table[j][i] = random(0, top)
  }
  return `${n}\n${table.map((row) => row.join(" ")).join("\n")}`
}

function small(random: Random) {
  return build(random, 2 * random(1, 4), 9)
}

function large(random: Random) {
  return build(random, 16, 1000)
}
