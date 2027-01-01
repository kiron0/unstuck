function solve(input: string) {
  const [[n], growsOn] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1000) throw new Error("Too many walks for this way")
  const near: number[][] = Array.from({ length: n + 1 }, () => [])
  growsOn.forEach((lower, i) => {
    near[lower].push(i + 2)
    near[i + 2].push(lower)
  })
  const scores = near.slice(1).map((starts, i) => {
    return starts.reduce((product, start) => {
      const piece = new Set([i + 1, start])
      for (const knot of piece) {
        if (knot === i + 1) continue
        for (const next of near[knot]) piece.add(next)
      }
      return product * (piece.size - 1)
    }, 1)
  })
  const best = Math.max(...scores)
  return `${best} ${scores.filter((score) => score === best).length}`
}
