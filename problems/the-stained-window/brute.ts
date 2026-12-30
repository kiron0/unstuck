function solve(input: string) {
  const [size, ...rows] = input.trim().split("\n")
  const [r, c] = size.split(" ").map(Number)
  if (r * c > 20000) throw new Error("The window is too large for this way")
  const dots = Array.from({ length: 3 * r }, (_, y) =>
    Array.from({ length: 3 * c }, (_, x) => {
      const sign = rows[Math.floor(y / 3)][Math.floor(x / 3)]
      if (sign === ".") return 2
      return (sign === "/" ? (y % 3) + (x % 3) === 2 : y % 3 === x % 3) ? 0 : 3
    }),
  )
  let pieces = 0
  let largest = 0
  for (let y = 0; y < 3 * r; y++) {
    for (let x = 0; x < 3 * c; x++) {
      if (!dots[y][x]) continue
      let total = dots[y][x]
      dots[y][x] = 0
      const open = [[y, x]]
      for (const [a, b] of open) {
        for (const [down, right] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const value = dots[a + down]?.[b + right]
          if (!value) continue
          total += value
          dots[a + down][b + right] = 0
          open.push([a + down, b + right])
        }
      }
      pieces++
      largest = Math.max(largest, total)
    }
  }
  return `${pieces} ${largest / 9}`
}
