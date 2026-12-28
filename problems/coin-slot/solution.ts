function solve(input: string) {
  const [, s, ...coins] = input.trim().split(/\s+/).map(Number)

  const fewest = [0]
  for (let price = 1; ; price++) {
    let least = Infinity
    for (const coin of coins) {
      if (coin <= price) least = Math.min(least, fewest[price - coin] + 1)
    }
    if (least > s) return price
    fewest.push(least)
  }
}
