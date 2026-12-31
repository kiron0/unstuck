function solve(input: string) {
  const [[n, m], ...notes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (m > 1000) throw new Error("Too many notes for this way")
  const minutes = new Array<number>(n).fill(0)
  for (let i = 0; i < m; i++) {
    if (notes[i][1] === 0) continue
    let depth = 0
    for (let k = i; k < m; k++) {
      if (notes[k][1] > 0) depth++
      else depth--
      if (depth === 0) break
      if (depth === 1) minutes[notes[i][1] - 1] += notes[k + 1][0] - notes[k][0]
    }
  }
  return minutes.join(" ")
}
