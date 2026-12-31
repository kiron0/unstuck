const mod = 1000000007

function solve(input: string) {
  const [[n], cards] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const primes: number[] = []
  for (let number = 2; number <= 120; number++) {
    if (primes.every((prime) => number % prime !== 0)) primes.push(number)
  }

  const basis = new Array<number>(primes.length).fill(0)
  let size = 0
  for (let card of cards) {
    let parity = 0
    primes.forEach((prime, i) => {
      while (card % prime === 0) {
        card /= prime
        parity ^= 1 << i
      }
    })

    while (parity) {
      const digit = 31 - Math.clz32(parity)
      if (basis[digit] === 0) {
        basis[digit] = parity
        size++
        break
      }
      parity ^= basis[digit]
    }
  }

  let ways = 1
  for (let i = size; i < n; i++) ways = (ways * 2) % mod
  return String((ways - 1 + mod) % mod)
}
