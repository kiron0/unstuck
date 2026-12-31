const SMALL = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]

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
  for (const base of SMALL) if (n % base === 0n) return n === base
  let odd = n - 1n
  let halvings = 0
  for (; !(odd & 1n); odd >>= 1n) halvings++
  return SMALL.every((base) => {
    let power = raise(base, odd, n)
    if (power === 1n || power === n - 1n) return true
    for (let i = 1; i < halvings; i++) {
      power = (power * power) % n
      if (power === n - 1n) return true
    }
    return false
  })
}

const common = (a: bigint, b: bigint): bigint => (b ? common(b, a % b) : a)

const divisor = (n: bigint) => {
  for (const base of SMALL) if (n % base === 0n) return base
  for (let c = 1n; ; c++) {
    let slow = 2n
    let fast = 2n
    let product = 1n
    for (let step = 1; ; step++) {
      slow = (slow * slow + c) % n
      fast = (fast * fast + c) % n
      fast = (fast * fast + c) % n
      const distance = slow > fast ? slow - fast : fast - slow
      const next = (product * distance) % n
      if (distance && !next) return common(n, distance)
      if (distance) product = next
      if (distance && step % 100) continue
      const found = common(n, product)
      if (found > 1n) return found
      if (!distance) break
    }
  }
}

const factors = (n: bigint): bigint[] => {
  if (prime(n)) return [n]
  const part = divisor(n)
  return [...factors(part), ...factors(n / part)]
}

function solve(input: string) {
  const [, ...orders] = input.trim().split("\n")

  const pack = (cookies: string) => {
    return factors(BigInt(cookies)).sort((a, b) => (a < b ? -1 : 1)).join(" ")
  }

  return orders.map(pack).join("\n")
}
