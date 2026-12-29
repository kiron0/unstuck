function solve(input: string) {
  const [[n], boxes, wishes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let low = 0
  let high = n - 1
  while (low < high) {
    const middle = (low + high) >> 1
    if (boxes[middle] > boxes[n - 1]) low = middle + 1
    else high = middle
  }
  const start = low

  const places = wishes.map((wish) => {
    let from = 0
    let to = n
    while (from < to) {
      const middle = (from + to) >> 1
      if (boxes[(start + middle) % n] < wish) from = middle + 1
      else to = middle
    }
    return from === n ? 0 : ((start + from) % n) + 1
  })

  return places.join(" ")
}
