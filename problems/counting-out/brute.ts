function solve(input: string) {
  const [[n, start], cards] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const here = Array<boolean>(n).fill(true)
  const order: number[] = []
  let at = start - 1
  while (true) {
    here[at] = false
    order.push(at + 1)
    if (order.length === n) return order.join(" ")
    let count = ((cards[at] - 1) % (n - order.length)) + 1
    while (count > 0) {
      at = (at + 1) % n
      if (here[at]) count--
    }
  }
}
