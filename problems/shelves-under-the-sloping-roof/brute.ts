function solve(input: string) {
  const [[n], lengths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 7) throw new Error("Too many orders for this way")
  let best = Infinity

  function visit(order: number[]) {
    if (order.length === n) {
      const swaps = order.reduce((sum, item, i) => sum + order.slice(0, i).filter((other) => other > item).length, 0)
      best = Math.min(best, swaps)
      return
    }
    lengths.forEach((length, item) => {
      if (!order.includes(item) && length <= order.length) visit([...order, item])
    })
  }

  visit([])
  return best === Infinity ? -1 : best
}
