const PRIME = 1000000007

function solve(input: string) {
  const [n, k] = input.trim().split(" ").map(Number)

  const powers = [1]
  for (let i = 1; i <= n; i++) powers.push(times(powers[i - 1], k))

  let total = 0
  for (let turn = 1; turn <= n; turn++) total = (total + powers[gcd(turn, n)]) % PRIME

  return times(total, power(n, PRIME - 2))
}

function times(one: number, other: number) {
  const high = Math.floor(other / 65536)
  return (((one * high) % PRIME) * 65536 + one * (other % 65536)) % PRIME
}

function power(base: number, exponent: number) {
  let result = 1
  for (let rest = exponent; rest > 0; rest = Math.floor(rest / 2)) {
    if (rest % 2) result = times(result, base)
    base = times(base, base)
  }
  return result
}

function gcd(one: number, other: number) {
  while (other) [one, other] = [other, one % other]
  return one
}
