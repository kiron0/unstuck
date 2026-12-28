function solve(input: string) {
  const lines = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const [n, m] = lines[0]
  const cables: (number[] | null)[] = lines.slice(1, m + 1)
  const answer: number[] = []
  for (const cut of lines[m + 1]) {
    cables[cut - 1] = null
    const seen = new Set()
    let groups = 0
    for (let house = 1; house <= n; house++) {
      if (seen.has(house)) continue
      groups++
      const queue = [house]
      seen.add(house)
      for (const at of queue) {
        for (const cable of cables) {
          if (!cable?.includes(at)) continue
          const other = cable[0] === at ? cable[1] : cable[0]
          if (!seen.has(other)) {
            seen.add(other)
            queue.push(other)
          }
        }
      }
    }
    answer.push(groups)
  }
  return answer.join(" ")
}
