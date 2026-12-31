function solve(input: string) {
  const [, ...orders] = input.trim().split("\n")

  return orders.map((cookies) => String(BigInt(cookies))).join("\n")
}
