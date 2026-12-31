function solve(input: string) {
  const [[n, first], ...cards] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many mules for this way")
  const order: number[] = []
  for (let mule = first; mule; mule = cards[mule - 1][1]) {
    let place = order.length
    while (place > 0 && cards[order[place - 1] - 1][0] > cards[mule - 1][0]) place--
    order.splice(place, 0, mule)
  }
  return order.join(" ")
}
