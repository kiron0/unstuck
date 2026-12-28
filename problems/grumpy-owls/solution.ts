function solve(input: string) {
  const [, ...wood] = input.trim().split("\n")
  const n = wood.length
  const trees = wood.map((row) => [...row].reduce((bits, square, i) => (square === "T" ? bits | (1 << i) : bits), 0))

  const place = (row: number, columns: number, left: number, right: number): number => {
    if (row === n) return 1
    let count = 0
    let free = trees[row] & ~(columns | left | right)
    while (free) {
      const tree = free & -free
      free ^= tree
      count += place(row + 1, columns | tree, (left | tree) << 1, (right | tree) >> 1)
    }
    return count
  }

  return place(0, 0, 0, 0)
}
