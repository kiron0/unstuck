function solve(input: string) {
  const data = input.trim().split(/\s+/).map(Number)
  const [n, q] = data

  const older = new Int32Array(n + 1)
  const depth = new Int32Array(n + 1)
  older[1] = 1
  for (let recipe = 2; recipe <= n; recipe++) {
    older[recipe] = data[recipe]
    depth[recipe] = depth[older[recipe]] + 1
  }

  const jumps = [older]
  while (1 << jumps.length < n) {
    const half = jumps.at(-1)!
    jumps.push(half.map((recipe) => half[recipe]))
  }

  const meet = (a: number, b: number) => {
    if (depth[a] < depth[b]) [a, b] = [b, a]
    const gap = depth[a] - depth[b]
    jumps.forEach((jump, level) => {
      if ((gap >> level) & 1) a = jump[a]
    })
    if (a === b) return a
    for (let level = jumps.length - 1; level >= 0; level--) {
      if (jumps[level][a] === jumps[level][b]) continue
      a = jumps[level][a]
      b = jumps[level][b]
    }
    return older[a]
  }

  const answers: number[] = []
  for (let i = n + 1; i < n + 1 + 2 * q; i += 2) answers.push(meet(data[i], data[i + 1]))
  return answers.join("\n")
}
