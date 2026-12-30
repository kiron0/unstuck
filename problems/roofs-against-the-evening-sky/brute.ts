function solve(input: string) {
  const [[n], ...houses] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many houses for this way")
  const places = [...new Set(houses.flatMap(([left, right]) => [left, right]))].sort((one, other) => one - other)
  const changes: string[] = []
  let last = 0
  for (const place of places) {
    let height = 0
    for (const [left, right, tall] of houses) if (left <= place && place < right) height = Math.max(height, tall)
    if (height !== last) changes.push(`${place} ${height}`)
    last = height
  }
  return [changes.length, ...changes].join("\n")
}
