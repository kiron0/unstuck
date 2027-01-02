function solve(input: string) {
  const [, ...names] = input.trim().split("\n")
  const inside: number[][] = names.map(() => [])
  names.forEach((name, i) => {
    names.forEach((other, j) => {
      if (i !== j && name.includes(other)) inside[i].push(j)
    })
  })

  const partner = names.map(() => -1)
  function search(name: number, visited: Set<number>): boolean {
    for (const other of inside[name]) {
      if (visited.has(other)) continue
      visited.add(other)
      if (partner[other] !== -1 && !search(partner[other], visited)) continue
      partner[other] = name
      return true
    }
    return false
  }

  const pairs = names.filter((_, i) => search(i, new Set())).length
  return names.length - pairs
}
