function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [k, n] = first.split(" ")
  const [factors, years] = lines.map((line) => line.split(" ").map(Number))

  return BigInt(n) <= BigInt(k) ? years[Number(n) - 1] : factors[0]
}
