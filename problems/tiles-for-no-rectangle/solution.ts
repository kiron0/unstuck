const BASES = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]

const raise = (base: bigint, times: bigint, n: bigint) => {
  let result = 1n
  let square = base
  for (let left = times; left; left >>= 1n) {
    if (left & 1n) result = (result * square) % n
    square = (square * square) % n
  }
  return result
}

const prime = (n: bigint) => {
  for (const base of BASES) if (n % base === 0n) return n === base
  let odd = n - 1n
  let halvings = 0
  while (!(odd & 1n)) {
    odd >>= 1n
    halvings++
  }
  return BASES.every((base) => {
    let power = raise(base, odd, n)
    if (power === 1n || power === n - 1n) return true
    for (let i = 1; i < halvings; i++) {
      power = (power * power) % n
      if (power === n - 1n) return true
    }
    return false
  })
}

function solve(input: string) {
  const [, ...boxes] = input.trim().split("\n").map(BigInt)
  return boxes.map((tiles) => (tiles === 1n || prime(tiles) ? "row" : "rectangle")).join("\n")
}
