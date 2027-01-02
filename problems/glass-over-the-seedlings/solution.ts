function solve(input: string) {
  const [size, ...rows] = input.trim().split("\n")
  const [h, w] = size.split(" ").map(Number)
  const grid = [...rows, ""].map((row) => `${row}.`).join("")
  const line = w + 1
  const partner = new Int32Array(grid.length).fill(-1)
  let visited = new Uint8Array(grid.length)

  function search(place: number): boolean {
    visited[place] = 1
    for (const other of [place + 1, place - 1, place + line, place - line]) {
      if (grid[other] !== "*") continue
      if (partner[other] !== -1 && (visited[partner[other]] || !search(partner[other]))) continue
      partner[other] = place
      partner[place] = other
      return true
    }
    return false
  }

  let pairs = 0
  for (let before = -1; before !== pairs; ) {
    before = pairs
    visited = new Uint8Array(grid.length)
    for (let place = 0; place < h * line; place++) {
      const dark = (Math.floor(place / line) + (place % line)) % 2 === 0
      if (dark && grid[place] === "*" && partner[place] === -1 && search(place)) pairs++
    }
  }
  const seedlings = grid.split("*").length - 1
  return seedlings - pairs
}
