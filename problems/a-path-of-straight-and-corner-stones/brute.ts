function solve(input: string) {
  const length = Number(input.trim())
  if (length > 12) throw new Error("Too many ways for this way")
  const pieces = [
    [[0, 0], [1, 0]],
    [[0, 0], [0, 1]],
    [[0, 0], [1, 0], [0, 1]],
    [[0, 0], [1, 0], [1, 1]],
    [[0, 0], [0, 1], [1, 1]],
    [[0, 0], [1, 0], [1, -1]],
    [[0, 0], [0, 1], [-1, 1]],
  ]
  const covered = [new Array<boolean>(length).fill(false), new Array<boolean>(length).fill(false)]
  let ways = 0
  function fill() {
    for (let place = 0; place < length; place++) {
      for (let row = 0; row < 2; row++) {
        if (covered[row][place]) continue
        for (const piece of pieces) {
          const squares = piece.map(([down, right]) => [row + down, place + right])
          if (!squares.every(([r, p]) => r >= 0 && r < 2 && p >= 0 && p < length && !covered[r][p])) continue
          for (const [r, p] of squares) covered[r][p] = true
          fill()
          for (const [r, p] of squares) covered[r][p] = false
        }
        return
      }
    }
    ways++
  }
  fill()
  return ways
}
