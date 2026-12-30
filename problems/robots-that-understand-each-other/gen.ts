function build(numbers: number[]) {
  return `${numbers.length}\n${numbers.join(" ")}`
}

function some(random: Random, n: number, most: number) {
  return build(Array.from({ length: n }, () => random(1, most)))
}

function small(random: Random) {
  return some(random, random(1, 10), 10 ** random(1, 3))
}

function large(random: Random) {
  return some(random, 100000, 1000000)
}

function primes(from: number, count: number) {
  const list: number[] = []
  for (let number = from; list.length < count; number++) {
    let prime = number > 1
    for (let i = 2; prime && i * i <= number; i++) if (number % i === 0) prime = false
    if (prime) list.push(number)
  }
  return list
}

function edges(random: Random) {
  const n = 100000
  const chain = primes(2, 160)
  return [
    "1\n1",
    "3\n1 1 1",
    "2\n1000000 999999",
    "4\n999983 999983 999979 1",
    build(Array.from({ length: n }, () => 1)),
    build(Array.from({ length: n }, () => 1000000)),
    build(Array.from({ length: n }, (_, i) => i + 1)),
    build(Array.from({ length: n }, (_, i) => 1000000 - i)),
    build(chain.slice(1).map((prime, i) => prime * chain[i]).reverse()),
    build(primes(500000, 1000)),
    some(random, 1200, 1000000),
    build(primes(300, 1100).map((prime) => prime * random(1, 3))),
  ]
}
