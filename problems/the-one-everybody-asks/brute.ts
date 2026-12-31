function solve(input: string) {
  const [[n, m], ...pairs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 2000000) throw new Error("Too many people for this way")
  for (let person = 1; person <= n; person++) {
    if (pairs.some(([a]) => a === person)) continue
    const fans = new Set(pairs.filter(([, b]) => b === person).map(([a]) => a))
    if (fans.size === n - 1) return String(person)
  }
  return "-1"
}
