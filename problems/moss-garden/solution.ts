function solve(input: string) {
  const [size, ...garden] = input.trim().split("\n")
  const [rows, cols] = size.split(" ").map(Number)

  const hours = Array.from({ length: rows }, () => new Int32Array(cols).fill(-1))
  const queue: number[][] = []
  const turnGreen = (r: number, c: number, hour: number) => {
    hours[r][c] = hour
    queue.push([r, c])
  }
  let soil = 0
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (garden[r][c] !== "#") soil++
      if (garden[r][c] === "M") turnGreen(r, c, 0)
    }
  }

  for (const [r, c] of queue) {
    for (const [down, right] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const [y, x] = [r + down, c + right]
      if (y < 0 || y >= rows || x < 0 || x >= cols) continue
      if (garden[y][x] !== "#" && hours[y][x] < 0) turnGreen(y, x, hours[r][c] + 1)
    }
  }

  if (queue.length < soil) return -1
  const [r, c] = queue[queue.length - 1]
  const last = hours[r][c]
  return `${last} ${queue.filter(([y, x]) => hours[y][x] === last).length}`
}
