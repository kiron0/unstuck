function multiply(one: number, other: number, modulus: number) {
  const high = Math.floor(one / 65536)
  const low = one % 65536
  return (((high * other) % modulus) * 65536 + low * other) % modulus
}

function power(base: number, exponent: number, modulus: number) {
  let result = 1
  while (exponent) {
    if (exponent & 1) result = multiply(result, base, modulus)
    base = multiply(base, base, modulus)
    exponent >>= 1
  }
  return result
}

function solve(input: string) {
  const [, ...machines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const answers = machines.map(([a, b, c]) => {
    const positions = power(b, c, 1000000006)
    return power(a, positions, 1000000007)
  })

  return answers.join("\n")
}
