function solve(input: string) {
  const [[n, m], ...times] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 1000000) throw new Error("Too many pairs for this way")
  const both = times
    .slice(0, n)
    .flatMap(([a, b]) => times.slice(n).map(([c, d]) => [Math.max(a, c), Math.min(b, d)]))
    .filter(([start, end]) => start < end)
    .sort(([a], [b]) => a - b)
  return [both.length, ...both.map((time) => time.join(" "))].join("\n")
}
