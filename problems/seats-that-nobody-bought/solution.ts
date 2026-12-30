function solve(input: string) {
  const [, sold, guests] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const seat = (k: number) => {
    let from = 0
    let to = sold.length
    while (from < to) {
      const middle = (from + to) >> 1
      if (sold[middle] - middle - 1 < k) from = middle + 1
      else to = middle
    }
    return k + from
  }

  return guests.map(seat).join(" ")
}
