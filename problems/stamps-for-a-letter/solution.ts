function solve(input: string) {
  const [, price, ...stamps] = input.trim().split(/\s+/).map(Number)

  const ways = Array<number>(price + 1).fill(0)
  ways[0] = 1
  for (const stamp of stamps) {
    for (let sum = stamp; sum <= price; sum++) {
      ways[sum] = (ways[sum] + ways[sum - stamp]) % 1000000007
    }
  }

  return ways[price]
}
