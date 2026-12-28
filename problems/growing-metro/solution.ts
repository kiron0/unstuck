function solve(input: string) {
  const [n, m, ...data] = input.trim().split(/\s+/).map(Number)
  const opening = Array<number>(n + 1)
  for (let i = 0; i < n; i++) opening[data[i]] = i

  const time = Array.from({ length: n }, () => new Float64Array(n).fill(Infinity))
  for (let i = 0; i < n; i++) time[i][i] = 0
  for (let i = n; i < n + 3 * m; i += 3) {
    const [a, b] = [opening[data[i]], opening[data[i + 1]]]
    time[a][b] = time[b][a] = Math.min(time[a][b], data[i + 2])
  }

  const answers: number[] = []
  for (let stop = 0; stop < n; stop++) {
    for (let a = 0; a < n; a++) {
      const there = time[a][stop]
      for (let b = 0; b < n; b++) time[a][b] = Math.min(time[a][b], there + time[stop][b])
    }
    let slowest = 0
    for (let a = 0; a <= stop; a++) {
      for (let b = 0; b < a; b++) slowest = Math.max(slowest, time[a][b])
    }
    answers.push(slowest === Infinity ? -1 : slowest)
  }

  return answers.join(" ")
}
