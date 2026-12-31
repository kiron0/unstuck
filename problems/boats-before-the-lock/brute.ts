function solve(input: string) {
  const [[n], ...boats] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many boats for this way")
  const row = [...boats].sort((a, b) => a[0] - b[0])
  const starts: number[] = []
  row.forEach(([distance, speed], i) => {
    const free = row.slice(0, i).every((other) => other[0] * speed < distance * other[1])
    if (free) starts.push(i)
  })
  const sizes = starts.map((start, i) => (starts[i + 1] ?? n) - start)
  return `${starts.length} ${Math.max(...sizes)}`
}
