function solve(input: string) {
  const [n, m, k, ...data] = input.trim().split(/\s+/).map(Number)
  const room = data.slice(0, m)
  const wishes: number[][] = Array.from({ length: n }, () => [])
  for (let i = m; i < m + 2 * k; i += 2) wishes[data[i] - 1].push(data[i + 1] - 1)

  const groups: number[][] = Array.from({ length: m }, () => [])
  const place = (helper: number, asked: Set<number>): boolean => {
    for (const shift of wishes[helper]) {
      if (asked.has(shift)) continue
      asked.add(shift)
      const group = groups[shift]
      if (group.length < room[shift]) {
        group.push(helper)
        return true
      }
      for (let i = 0; i < group.length; i++) {
        if (!place(group[i], asked)) continue
        group[i] = helper
        return true
      }
    }
    return false
  }

  let placed = 0
  for (let helper = 0; helper < n; helper++) if (place(helper, new Set())) placed++
  return placed
}
