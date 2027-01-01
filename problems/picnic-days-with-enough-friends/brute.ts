function solve(input: string) {
  const [[n, k, q], ...stretches] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const long = stretches.slice(n).reduce((sum, [from, to]) => sum + to - from + 1, q)
  if (long * n > 10000000) throw new Error("Too many days for this way")
  const friends = stretches.slice(0, n)
  return stretches
    .slice(n)
    .map(([from, to]) => {
      let good = 0
      for (let day = from; day <= to; day++) if (friends.filter(([a, b]) => a <= day && day <= b).length >= k) good++
      return good
    })
    .join("\n")
}
