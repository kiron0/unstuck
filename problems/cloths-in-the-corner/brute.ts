function solve(input: string) {
  const [[n, q], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 10000000) throw new Error("Too many cloths for this way")
  const cloths = lines.slice(0, n)
  return lines.slice(n).map(([x, y]) => cloths.filter(([w, d]) => w >= x && d >= y).length).join("\n")
}
