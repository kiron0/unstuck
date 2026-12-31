function solve(input: string) {
  const [h, w] = input.trim().split(" ").map(Number)
  if (h * w > 56) throw new Error("The floor is too large for this way")
  const used = Array.from({ length: h }, () => new Array<boolean>(w).fill(false))
  const fits = (left: number): boolean => {
    const place = used.flat().indexOf(false)
    if (place < 0) return true
    if (left === 0) return false
    const r = Math.floor(place / w)
    const c = place % w
    const paint = (size: number, value: boolean) => {
      for (let i = 0; i < size; i++) used[r + i].fill(value, c, c + size)
    }
    for (let size = 1; r + size <= h && c + size <= w && !used[r][c + size - 1]; size++) {
      paint(size, true)
      const done = fits(left - 1)
      paint(size, false)
      if (done) return true
    }
    return false
  }
  let tiles = 1
  while (!fits(tiles)) tiles++
  return String(tiles)
}
