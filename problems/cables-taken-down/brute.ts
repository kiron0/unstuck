function solve(input: string) {
  const [[n], diary] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many lighthouses for this way")
  const standing = new Set(Array.from({ length: n }, (_, i) => i + 1))
  const lines = diary.map((other, day) => {
    const later = new Set(diary.slice(day))
    const gone = [...standing].find((lighthouse) => !later.has(lighthouse))!
    standing.delete(gone)
    return `${gone} ${other}`
  })
  return [...lines, [...standing].join(" ")].join("\n")
}
