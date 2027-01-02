function squares(rows: number, columns: number) {
  return Array.from({ length: rows * columns }, (_, i) => [Math.floor(i / columns) + 1, (i % columns) + 1])
}

function build(rows: number, columns: number, days: number[][]) {
  return `${rows} ${columns}\n${days.map((day) => day.join(" ")).join("\n")}`
}

function mix(random: Random, list: number[][]) {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = result[i]
    result[i] = result[j]
    result[j] = item
  }
  return result
}

function small(random: Random) {
  const rows = random(1, 5)
  const columns = random(1, 5)
  return build(rows, columns, mix(random, squares(rows, columns)))
}

function large(random: Random) {
  const rows = [2, 20, 447, 2000, 50000][random(0, 4)]
  const columns = Math.floor(200000 / rows)
  return build(rows, columns, mix(random, squares(rows, columns)))
}

function snake(size: number) {
  const onPath = ([y, x]: number[]) => y % 2 === 1 || x === (y % 4 === 2 ? size : 1)
  const all = squares(size, size)
  return [...all.filter((square) => !onPath(square)), ...all.filter(onPath)]
}

function edges(random: Random) {
  const n = 200000
  return [
    build(1, 1, [[1, 1]]),
    build(1, 2, [[1, 2], [1, 1]]),
    build(2, 1, [[2, 1], [1, 1]]),
    build(2, 3, [[1, 2], [2, 2], [2, 3], [1, 1], [1, 3], [2, 1]]),
    build(3, 3, squares(3, 3)),
    build(1, n, squares(1, n)),
    build(n, 1, squares(n, 1)),
    build(447, 447, squares(447, 447)),
    build(447, 447, squares(447, 447).sort((a, b) => a[1] - b[1] || a[0] - b[0])),
    build(445, 445, snake(445)),
    build(2, 100000, mix(random, squares(2, 100000))),
    build(25, 30, mix(random, squares(25, 30))),
  ]
}
