function solve(input: string) {
  const [[n], factors] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 800) throw new Error("Too many widths for this way")
  for (let most = 1; ; most *= 4) {
    const found = new Set([1])
    for (const width of found) for (const factor of factors) if (width * factor <= most) found.add(width * factor)
    if (found.size >= n) return [...found].sort((a, b) => a - b)[n - 1]
  }
}
