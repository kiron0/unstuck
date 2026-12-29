function solve(input: string) {
  const [n, ...steps] = input.trim().split(/\s+/).map(Number)

  let x = 0
  for (let i = 0; i < n; i += 2) x ^= steps[i]
  if (x === 0) return 0

  let moves = 0
  for (let i = 0; i < n; i += 2) {
    const barrels = steps[i]
    const above = steps[i + 1] ?? 0
    const wanted = barrels ^ x
    const enough = wanted - barrels <= above
    if (wanted < barrels || enough) moves++
  }

  return moves
}
