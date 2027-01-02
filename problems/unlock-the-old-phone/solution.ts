function solve(input: string) {
  const [lengths, ...rows] = input.trim().split("\n")
  const [a, b] = lengths.split(" ").map(Number)
  const works = [...rows.join("")].map((dot) => dot === ".")
  const used = works.map(() => false)

  function between(from: number, to: number) {
    const rowsApart = Math.floor(from / 3) - Math.floor(to / 3)
    const columnsApart = (from % 3) - (to % 3)
    return rowsApart % 2 === 0 && columnsApart % 2 === 0 ? (from + to) / 2 : -1
  }

  function count(last: number, length: number): number {
    let patterns = length >= a ? 1 : 0
    if (length === b) return patterns
    for (let next = 0; next < 9; next++) {
      if (used[next] || !works[next]) continue
      const middle = last >= 0 ? between(last, next) : -1
      if (middle >= 0 && works[middle] && !used[middle]) continue
      used[next] = true
      patterns += count(next, length + 1)
      used[next] = false
    }
    return patterns
  }

  return count(-1, 0)
}
