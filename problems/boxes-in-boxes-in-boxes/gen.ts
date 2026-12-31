function build(orders: (number | bigint)[]) {
  return [orders.length, ...orders].join("\n")
}

function primeBelow(start: number) {
  for (let n = start; ; n--) {
    let good = n > 1
    for (let i = 2; good && i * i <= n; i++) if (n % i === 0) good = false
    if (good) return n
  }
}

function product(random: Random, count: number, low: number, high: number) {
  let result = 1n
  for (let i = 0; i < count; i++) result *= BigInt(primeBelow(random(low, high)))
  return result
}

function small(random: Random) {
  return build(Array.from({ length: random(1, 5) }, () => {
    const kind = random(0, 4)
    if (kind === 0) return random(2, 100)
    if (kind === 1) return product(random, 2, 41, 30000)
    if (kind === 2) return product(random, 1, 41, 9000) ** 2n
    if (kind === 3) return product(random, 3, 41, 900)
    return random(2, 100000000)
  }))
}

function large(random: Random) {
  return build(Array.from({ length: 20 }, () => product(random, 2, 900000000, 1000000000)))
}

function edges(random: Random) {
  const list = (order: () => number | bigint) => Array.from({ length: 20 }, order)
  const whole = (value: string) => BigInt(value)
  return [
    "1\n2",
    build([2, 3, 4, 5, 6, 8, 9, 22, 41, 1681, 1763, 68921, 2809, 3481]),
    build([10n ** 18n, 2n ** 59n, 3n ** 37n, whole("999999999999999989"), whole("999999866000004473")]),
    build(list(() => product(random, 1, 990000000, 1000000000) ** 2n)),
    build(list(() => product(random, 3, 900000, 1000000))),
    build(list(() => product(random, 1, 900000, 1000000) ** 3n)),
    build(list(() => product(random, 4, 25000, 31600))),
    build(list(() => product(random, 8, 41, 170))),
    build(list(() => BigInt(random(100000000, 999999999)) * 1000000000n + BigInt(random(0, 999999999)))),
    build(list(() => random(2, 1000000) * random(2, 1000000))),
  ]
}
