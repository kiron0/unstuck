function solve(input: string) {
  const [, ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const groups: { weight: number; count: number }[] = []
  const answers: bigint[] = []
  let front = 0
  for (const [kind, first, second] of events) {
    if (kind === 1) {
      groups.push({ weight: first, count: second })
      continue
    }
    let needed = first
    let total = 0n
    while (needed > 0) {
      const taken = Math.min(needed, groups[front].count)
      total += BigInt(taken) * BigInt(groups[front].weight)
      groups[front].count -= taken
      needed -= taken
      if (groups[front].count === 0) front++
    }
    answers.push(total)
  }
  return answers.join("\n")
}
