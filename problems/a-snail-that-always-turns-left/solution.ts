function solve(input: string) {
  const parts = input.trim().split("\n")[1].split(" ").map(Number)
  for (let part = 3; part < parts.length; part++) {
    const [f, e, d, c, b, a] = [0, 1, 2, 3, 4, 5].map((back) => parts[part - back] ?? 0)
    if (d <= f && e <= c) return part + 1
    if (part >= 4 && e === c && d <= f + b) return part + 1
    if (part >= 5 && b <= d && e <= c && d <= f + b && c <= e + a) return part + 1
  }
  return 0
}
