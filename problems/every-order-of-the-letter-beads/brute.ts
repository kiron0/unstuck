function solve(input: string) {
  const beads = input.trim()
  if (beads.length > 7) throw new Error("Too many orders for this way")
  let orders = [""]
  for (const letter of beads) {
    orders = orders.flatMap((order) =>
      Array.from({ length: order.length + 1 }, (_, i) => order.slice(0, i) + letter + order.slice(i)),
    )
  }
  const words = [...new Set(orders)].sort()
  return [words.length, ...words].join("\n")
}
