function solve(input: string) {
  const [n, q, ...data] = input.trim().split(/\s+/).map(Number)

  let jump = [0, ...data.slice(0, n)]
  const at: number[] = []
  const passes: number[] = []
  for (let i = 0; i < q; i++) {
    at.push(data[n + 2 * i])
    passes.push(data[n + 2 * i + 1])
  }

  for (let bit = 0; bit < 30; bit++) {
    for (let i = 0; i < q; i++) {
      if ((passes[i] >> bit) & 1) at[i] = jump[at[i]]
    }
    jump = jump.map((middle) => jump[middle])
  }

  return at.join("\n")
}
