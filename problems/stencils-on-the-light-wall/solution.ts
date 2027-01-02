function solve(input: string) {
  const [[k, m], rows, stencils] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (m <= k) return rows[m - 1]
  const allOn = 2 ** 30 - 1
  const places = rows.map((_, i) => i)
  let table = places.map((i) =>
    places.map((j) =>
      i === 0 ? stencils[j] : j === i - 1 ? allOn : 0,
    ),
  )
  let wall = [...rows].reverse()
  for (let steps = m - k; steps > 0; steps = Math.floor(steps / 2)) {
    if (steps % 2 === 1) wall = table.map((line) => line.reduce((sum, value, j) => sum ^ (value & wall[j]), 0))
    const old = table
    table = old.map((line) => places.map((j) => line.reduce((sum, value, i) => sum ^ (value & old[i][j]), 0)))
  }
  return wall[0]
}
