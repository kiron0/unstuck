function solve(input: string) {
  const [[n, q], colours, ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 5000000) throw new Error("The fence is too long for this way")
  const results: number[] = []
  for (const [kind, first, second] of events) {
    if (kind === 1) colours[first - 1] = second
    else results.push(new Set(colours.slice(first - 1, second)).size)
  }
  return results.join("\n")
}
