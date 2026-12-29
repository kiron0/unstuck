function solve(input: string) {
  const [[, m], ...corridors] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (m > 14) throw new Error("Too many corridors for this way")
  corridors.sort((one, other) => one[1] - other[1])
  const used = Array<boolean>(m).fill(false)
  const walk = (route: number[]): number[] | undefined => {
    if (route.length > m) return route
    for (let i = 0; i < m; i++) {
      if (used[i] || corridors[i][0] !== route[route.length - 1]) continue
      used[i] = true
      const found = walk([...route, corridors[i][1]])
      if (found) return found
      used[i] = false
    }
  }
  return walk([1])?.join(" ") ?? -1
}
