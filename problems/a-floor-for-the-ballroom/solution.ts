const MOD = 1000003

function raise(base: number, exponent: number) {
  let result = 1
  for (; exponent; exponent >>= 1) {
    if (exponent & 1) result = (result * base) % MOD
    base = (base * base) % MOD
  }
  return result
}

function solve(input: string) {
  const [, ...factors] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let count = 1
  let turns = 1
  let sum = 1
  let product = 1

  for (const [prime, power] of factors) {
    const pairs = (((power * (power + 1)) / 2) % (MOD - 1)) * turns
    product = (raise(product, power + 1) * raise(prime, pairs % (MOD - 1))) % MOD
    const steps = (raise(prime, power + 1) + MOD - 1) * raise(prime - 1, MOD - 2)
    sum = (sum * (steps % MOD)) % MOD
    count = (count * (power + 1)) % MOD
    turns = (turns * (power + 1)) % (MOD - 1)
  }

  return `${count} ${sum} ${product}`
}
