function solve(input: string) {
  const [[n, mark, first], sizes, after] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const heights = [0, ...sizes]
  const next = [0, ...after, 0]

  const last = [0, n + 1]
  let child = first
  while (child) {
    const line = heights[child] < mark ? 0 : 1
    next[last[line]] = child
    last[line] = child
    child = next[child]
  }

  next[last[1]] = 0
  next[last[0]] = next[n + 1]
  return `${next[0]}\n${next.slice(1, n + 1).join(" ")}`
}
