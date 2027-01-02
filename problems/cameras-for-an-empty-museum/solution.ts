function solve(input: string) {
  const [size, ...grid] = input.trim().split("\n")
  const [h, w] = size.split(" ").map(Number)
  const links: number[][] = []
  const downAt = new Array<number>(w).fill(-1)
  let across = -1
  let down = -1
  for (let row = 0; row < h; row++) {
    for (let column = 0; column < w; column++) {
      if (column === 0 || grid[row][column - 1] === "#") across++
      if (row === 0 || grid[row - 1][column] === "#") downAt[column] = ++down
      if (!links[across]) links[across] = []
      if (grid[row][column] === ".") links[across].push(downAt[column])
    }
  }

  const partner = new Int32Array(down + 1).fill(-1)
  const matched = new Uint8Array(across + 1)
  let visited = new Uint8Array(across + 1)

  function search(stretch: number): boolean {
    visited[stretch] = 1
    for (const other of links[stretch]) {
      if (partner[other] !== -1 && (visited[partner[other]] || !search(partner[other]))) continue
      partner[other] = stretch
      return true
    }
    return false
  }

  let pairs = 0
  for (let before = -1; before !== pairs; ) {
    before = pairs
    visited = new Uint8Array(across + 1)
    for (let stretch = 0; stretch <= across; stretch++) {
      if (matched[stretch] || visited[stretch] || !search(stretch)) continue
      matched[stretch] = 1
      pairs++
    }
  }
  return pairs
}
