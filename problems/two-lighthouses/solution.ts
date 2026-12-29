function euclid(p: number, q: number) {
  let [large, small, factor, following] = [p, q, 1, 0]
  while (small) {
    const times = Math.floor(large / small)
    ;[large, small] = [small, large - times * small]
    ;[factor, following] = [following, factor - times * following]
  }
  return [large, factor]
}

function solve(input: string) {
  const [, ...nights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const answers = nights.map(([a, p, b, q]) => {
    const [divisor, factor] = euclid(p, q)
    if ((b - a) % divisor) return -1

    const modulus = BigInt(q / divisor)
    const part = (BigInt((b - a) / divisor) * BigInt(factor < 0 ? factor + q / divisor : factor)) % modulus
    const steps = part < 0n ? part + modulus : part
    return BigInt(a) + steps * BigInt(p)
  })

  return answers.join("\n")
}
