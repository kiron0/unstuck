function solve(input: string) {
  const [[n], cards] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14) throw new Error("Too many cards for this way")
  const isSquare = (product: bigint) => {
    let low = 0n
    let high = product + 1n
    while (high - low > 1n) {
      const middle = (low + high) / 2n
      if (middle * middle <= product) low = middle
      else high = middle
    }
    return low * low === product
  }
  const count = (i: number, product: bigint): number => {
    if (i === n) return isSquare(product) ? 1 : 0
    return count(i + 1, product) + count(i + 1, product * BigInt(cards[i]))
  }
  return String(count(0, 1n) - 1)
}
