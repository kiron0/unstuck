function isPrime(value: number) {
  for (let i = 2; i * i <= value; i++) if (value % i === 0) return false
  return true
}

function prime(from: number) {
  let value = from
  while (!isPrime(value)) value--
  return value
}

function power(a: number, times: number, p: number) {
  let result = 1
  let base = a
  for (let rest = times; rest; rest = Math.floor(rest / 2)) {
    if (rest % 2) result = (result * base) % p
    base = (base * base) % p
  }
  return result
}

function build(machines: number[][]) {
  return [machines.length, ...machines.map((machine) => machine.join(" "))].join("\n")
}

function machine(random: Random, most: number) {
  const p = prime(random(2, most))
  return [p, random(1, p - 1), random(1, p - 1)]
}

function repeating(random: Random, p: number, parts: number) {
  const a = power(random(1, p - 1), Math.floor((p - 1) / parts), p)
  return [p, a, power(a, random(0, 200), p)]
}

function small(random: Random) {
  const most = random(0, 1) ? 40 : 1500
  return build(Array.from({ length: random(1, 6) }, () => machine(random, most)))
}

function large(random: Random) {
  return build(Array.from({ length: 50 }, () => {
    const p = prime(random(89000000, 90000000))
    return [p, random(2, p - 1), random(2, p - 1)]
  }))
}

function edges(random: Random) {
  const top = prime(90000000)
  return [
    build([[2, 1, 1]]),
    build([[3, 2, 2], [3, 1, 2], [3, 2, 1]]),
    build(Array.from({ length: 50 }, () => [top, 1, 2])),
    build(Array.from({ length: 50 }, () => [top, top - 1, top - 1])),
    build([[7681, 7680, 7680], [7681, 1, 1], repeating(random, 7681, 16), repeating(random, 7681, 30), repeating(random, 7681, 2)]),
    build(Array.from({ length: 50 }, () => machine(random, 90000))),
    build([[top, 2, top - 1], [top, 3, 2], [top, top - 2, 5]]),
  ]
}
