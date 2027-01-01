type Block = { p: bigint; q: bigint; s: bigint; t: bigint }

function solve(input: string) {
  const [n, a, step, m] = input.trim().split(" ").map(BigInt)

  function join(first: Block, second: Block): Block {
    return {
      p: (first.p * second.p) % m,
      q: (first.q * second.p + second.q) % m,
      s: (first.s * second.p + first.t * second.q + second.s) % m,
      t: (first.t + second.t) % m,
    }
  }

  let left = n
  let next = a
  let rest = 0n
  for (let limit = 10n; left > 0n; limit *= 10n) {
    if (next >= limit) continue
    const fitting = (limit - next + step - 1n) / step
    const count = fitting < left ? fitting : left
    let block: Block = { p: 1n, q: 0n, s: 0n, t: 0n }
    let power: Block = { p: limit % m, q: 1n, s: 0n, t: step % m }
    for (let steps = count; steps > 0n; steps /= 2n) {
      if (steps % 2n === 1n) block = join(block, power)
      power = join(power, power)
    }
    rest = (rest * block.p + next * block.q + block.s) % m
    next += count * step
    left -= count
  }
  return rest
}
