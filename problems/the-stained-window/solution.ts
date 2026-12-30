function solve(input: string) {
  const [size, ...rows] = input.trim().split("\n")
  const [r, c] = size.split(" ").map(Number)

  const group = Int32Array.from({ length: 2 * r * c }, (_, i) => i)
  const area = new Int32Array(2 * r * c)
  let pieces = 0
  let largest = 0
  rows.join("").split("").forEach((sign, i) => {
    area[2 * i] = sign === "." ? 2 : 1
    area[2 * i + 1] = sign === "." ? 0 : 1
    pieces += sign === "." ? 1 : 2
    largest = Math.max(largest, area[2 * i])
  })

  const find = (half: number) => {
    while (group[half] !== half) half = group[half] = group[group[half]]
    return half
  }
  const join = (one: number, other: number) => {
    let top = find(one)
    let root = find(other)
    if (top === root) return
    if (area[top] < area[root]) [top, root] = [root, top]
    group[root] = top
    area[top] += area[root]
    largest = Math.max(largest, area[top])
    pieces--
  }

  for (let row = 0; row < r; row++) {
    for (let column = 0; column < c; column++) {
      const at = 2 * (row * c + column)
      const sign = rows[row][column]
      if (column + 1 < c) join(at + (sign === "/" ? 1 : 0), at + 2 + (rows[row][column + 1] === "\\" ? 1 : 0))
      if (row + 1 < r) join(at + (sign === "." ? 0 : 1), at + 2 * c)
    }
  }

  return `${pieces} ${largest}`
}
