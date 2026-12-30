function solve(input: string) {
  const lines = input.trim().split("\n")
  const [n, q] = lines[0].split(" ").map(Number)
  if (n * q > 100000) throw new Error("Too many names for this way")
  const things = lines.slice(1, n + 1).map((line) => line.split(" "))
  return lines
    .slice(n + 1)
    .map((text) => {
      const fits = things.filter(([name]) => name.startsWith(text))
      const best = fits.sort(([a, x], [b, y]) => Number(y) - Number(x) || a.localeCompare(b))
      return best.slice(0, 3).map(([name]) => name).join(" ") || "-"
    })
    .join("\n")
}
