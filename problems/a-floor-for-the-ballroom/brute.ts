function solve(input: string) {
  const [, ...factors] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let divisors = [1]
  for (const [prime, power] of factors) {
    if (divisors.length * (power + 1) > 2000000) throw new Error("Too many divisors for this way")
    const old = divisors
    divisors = [...old]
    let part = 1
    for (let i = 0; i < power; i++) {
      part = (part * prime) % 1000003
      for (const divisor of old) divisors.push((divisor * part) % 1000003)
    }
  }
  const sum = divisors.reduce((total, divisor) => (total + divisor) % 1000003, 0)
  const product = divisors.reduce((total, divisor) => (total * divisor) % 1000003, 1)
  return `${divisors.length % 1000003} ${sum} ${product}`
}
