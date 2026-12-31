function solve(input: string) {
  const [, ...hotels] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (hotels.some(([n]) => n > 30000)) throw new Error("Too many rooms for this way")
  const boards = new Map<number, string[]>()
  return hotels.map(([n, k]) => {
    if (!boards.has(n)) boards.set(n, Array.from({ length: n }, (_, i) => String(i + 1)).sort())
    return boards.get(n)![k - 1]
  }).join("\n")
}
