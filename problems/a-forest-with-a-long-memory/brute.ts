function solve(input: string) {
  const [[k, n], factors, years] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 20000) throw new Error("Too many years for this way")
  const counts = [...years]
  while (counts.length < n) {
    let next = 0
    for (let i = 0; i < k; i++) next = (next + factors[i] * counts[counts.length - 1 - i]) % 1000003
    counts.push(next)
  }
  return counts[n - 1] % 1000003
}
