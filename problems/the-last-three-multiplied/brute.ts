function solve(input: string) {
  const [[n, k], first] = input.trim().split("\n").map((line) => line.split(" ").map(BigInt))
  if (n > 100000n) throw new Error("Too many steps for this way")
  const row = [...first]
  while (BigInt(row.length) < n) {
    const [a, b, c] = row.slice(-3)
    row.push((((a * b) % 1000000007n) * ((c * k) % 1000000007n)) % 1000000007n)
  }
  return row[Number(n) - 1]
}
