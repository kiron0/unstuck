function solve(input: string) {
  const data = input.trim().split(/\s+/).map(Number)
  const [n, m, q] = data
  const ends = data.slice(3, 3 + 2 * m)
  const cuts = data.slice(3 + 2 * m).map((cut) => cut - 1)

  const leader = Array.from({ length: n + 1 }, (_, i) => i)
  let groups = n

  const find = (house: number) => {
    while (leader[house] !== house) {
      leader[house] = leader[leader[house]]
      house = leader[house]
    }
    return house
  }
  const join = (cable: number) => {
    const a = find(ends[2 * cable])
    const b = find(ends[2 * cable + 1])
    if (a !== b) groups--
    leader[a] = b
  }

  const fails = new Set(cuts)
  for (let i = 0; i < m; i++) {
    if (!fails.has(i)) join(i)
  }

  const answer = Array<number>(q)
  for (let i = q - 1; i >= 0; i--) {
    answer[i] = groups
    join(cuts[i])
  }

  return answer.join(" ")
}
