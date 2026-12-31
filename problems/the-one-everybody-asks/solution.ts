function solve(input: string) {
  const [[n], ...pairs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const asks = new Int32Array(n + 1)
  const asked = new Int32Array(n + 1)
  for (const [a, b] of pairs) {
    asks[a]++
    asked[b]++
  }

  for (let person = 1; person <= n; person++) {
    if (asked[person] === n - 1 && asks[person] === 0) return String(person)
  }
  return "-1"
}
