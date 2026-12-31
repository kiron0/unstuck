function solve(input: string) {
  const [[n, m], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 100000) throw new Error("Too many stops for this way")
  const fewest = new Array<number>(n + 1).fill(-1)
  fewest[1] = 0
  let now = new Set(["1 0", "1 1"])
  for (let count = 1; count <= 2 * n; count++) {
    const later = new Set<string>()
    for (const [a, b, kind] of lines) {
      if (!now.has(`${a} ${1 - kind}`)) continue
      later.add(`${b} ${kind}`)
      if (fewest[b] < 0) fewest[b] = count
    }
    now = later
  }
  return fewest.slice(1).join(" ")
}
