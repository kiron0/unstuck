function solve(input: string) {
  const square = [...input.replace(/\s/g, "")]
  const fits = (place: number) =>
    square.every((sign, other) => {
      if (other === place || sign === "." || sign !== square[place]) return true
      const [row, col, r, c] = [Math.floor(place / 9), place % 9, Math.floor(other / 9), other % 9]
      return row !== r && col !== c && (Math.floor(row / 3) !== Math.floor(r / 3) || Math.floor(col / 3) !== Math.floor(c / 3))
    })
  if (square.some((sign, place) => sign !== "." && !fits(place))) return 0
  let ways = 0
  let calls = 0
  const fill = () => {
    if (++calls > 60000) throw new Error("Too many ways for this way")
    const place = square.indexOf(".")
    if (place < 0) {
      ways++
      return
    }
    for (let digit = 1; digit <= 9 && ways <= 1000; digit++) {
      square[place] = String(digit)
      if (fits(place)) fill()
    }
    square[place] = "."
  }
  fill()
  return ways > 1000 ? "many" : ways
}
