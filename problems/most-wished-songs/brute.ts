function solve(input: string) {
  const [first, ...songs] = input.trim().split("\n")
  const [n, k] = first.split(" ").map(Number)
  if (n > 3000) throw new Error("Too many wishes for this way")
  let left = [...songs]
  const lines: string[] = []
  while (lines.length < k) {
    let best = left[0]
    let most = 0
    for (const song of left) {
      const times = left.filter((other) => other === song).length
      if (times > most || (times === most && song < best)) {
        best = song
        most = times
      }
    }
    lines.push(`${best} ${most}`)
    left = left.filter((song) => song !== best)
  }
  return lines.join("\n")
}
