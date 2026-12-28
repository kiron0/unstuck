function solve(input: string) {
  const [k, n, m, ...data] = input.trim().split(/\s+/).map(Number)
  const minutes = [0, ...data.slice(0, k)]
  const first = data.slice(k, k + n)
  const second = data.slice(k + n, k + n + m)

  let above = Array<number>(m + 1).fill(0)
  for (const song of first) {
    const row = [0]
    for (let j = 0; j < m; j++) {
      if (song === second[j]) row.push(above[j] + minutes[song])
      else row.push(Math.max(above[j + 1], row[j]))
    }
    above = row
  }

  const both = [...first, ...second].reduce((sum, song) => sum + minutes[song], 0)
  return both - above[m]
}
