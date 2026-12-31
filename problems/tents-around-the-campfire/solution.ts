function solve(input: string) {
  const [[n, fire], tents] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const order = Array<number>(n)
  let low = 0
  let high = n - 1

  for (let i = n - 1; i >= 0; i--) {
    order[i] = fire - tents[low] > tents[high] - fire ? tents[low++] : tents[high--]
  }

  return order.join(" ")
}
