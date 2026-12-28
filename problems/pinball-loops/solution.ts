function solve(input: string) {
  const [n, m, ...data] = input.trim().split(/\s+/).map(Number)
  const lanes = Array.from({ length: m }, (_, i) => data.slice(3 * i, 3 * i + 3))

  const into: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of lanes) into[b].push(a)
  const leads = Array<boolean>(n + 1).fill(false)
  leads[n] = true
  const exits = [n]
  for (const bumper of exits) {
    for (const earlier of into[bumper]) {
      if (leads[earlier]) continue
      leads[earlier] = true
      exits.push(earlier)
    }
  }
  const useful = lanes.filter(([, b]) => leads[b])

  const score = Array<number>(n + 1).fill(-Infinity)
  score[1] = 0
  let improved = false
  for (let round = 1; round <= n; round++) {
    improved = false
    for (const [a, b, points] of useful) {
      if (score[a] + points <= score[b]) continue
      score[b] = score[a] + points
      improved = true
    }
  }

  return improved ? "endless" : score[n]
}
