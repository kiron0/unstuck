function solve(input: string) {
  const [[n, fire], tents] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many tents for this way")
  const left = [...tents]
  const order: number[] = []
  while (left.length) {
    let best = 0
    left.forEach((tent, i) => {
      if (Math.abs(tent - fire) < Math.abs(left[best] - fire)) best = i
    })
    order.push(...left.splice(best, 1))
  }
  return order.join(" ")
}
