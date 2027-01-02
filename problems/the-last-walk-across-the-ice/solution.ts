function solve(input: string) {
  const [[rows, columns], ...days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const upper = rows * columns
  const lower = upper + 1
  const parent = Array.from({ length: lower + 1 }, (_, i) => i)

  function find(place: number) {
    while (parent[place] !== place) {
      parent[place] = parent[parent[place]]
      place = parent[place]
    }
    return place
  }

  const join = (one: number, other: number) => {
    parent[find(one)] = find(other)
  }

  const frozen = new Uint8Array(rows * columns)
  for (let day = days.length - 1; day >= 0; day--) {
    const [row, column] = days[day].map((number) => number - 1)
    const square = row * columns + column
    frozen[square] = 1
    for (const [y, x] of [[row - 1, column], [row + 1, column], [row, column - 1], [row, column + 1]]) {
      if (y < 0 || y >= rows || x < 0 || x >= columns) continue
      if (frozen[y * columns + x]) join(square, y * columns + x)
    }
    if (row === 0) join(square, upper)
    if (row === rows - 1) join(square, lower)
    if (find(upper) === find(lower)) return day
  }
  return 0
}
