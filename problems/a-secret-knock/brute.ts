function solve(input: string) {
  const [row, sign] = input.trim().split("\n")
  if (row.length * sign.length > 1000000) throw new Error("Too many sounds for this way")
  const starts = row.split("").flatMap((_, i) => (row.slice(i, i + sign.length) === sign ? [i] : []))
  const most = starts.map(() => 1)
  starts.forEach((start, i) => {
    for (let j = 0; j < i; j++) if (starts[j] + sign.length <= start) most[i] = Math.max(most[i], most[j] + 1)
  })
  return `${starts.length} ${Math.max(0, ...most)}`
}
