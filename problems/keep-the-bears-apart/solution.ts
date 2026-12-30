function solve(input: string) {
  const [[n], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const paths: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of lines.slice(0, n - 1)) {
    paths[a].push(b)
    paths[b].push(a)
  }

  const number = new Int32Array(n + 1).fill(-1)
  const before = new Int32Array(n)
  const waiting = [[1, -1]]
  for (let count = 0; waiting.length; count++) {
    const [place, above] = waiting.pop()!
    number[place] = count
    before[count] = above
    for (const next of paths[place]) if (number[next] < 0) waiting.push([next, count])
  }

  const table = [before]
  for (let width = 1; 2 * width <= n; width *= 2) {
    const last = table[table.length - 1]
    table.push(last.map((value, i) => (i + width < n ? Math.min(value, last[i + width]) : value)))
  }
  const meet = (a: number, b: number) => {
    const level = 31 - Math.clz32(b - a)
    return Math.min(table[level][a + 1], table[level][b + 1 - (1 << level)])
  }

  const open = new Int32Array(n)
  const night = ([, ...places]: number[]) => {
    const bears = new Set(places.map((place) => number[place]))
    for (const bear of bears) if (bears.has(before[bear])) return -1
    const sorted = [...bears].sort((a, b) => a - b)
    const meetings = sorted.slice(1).map((bear, i) => meet(sorted[i], bear))
    const important = [...new Set([...sorted, ...meetings])].sort((a, b) => a - b)

    let nets = 0
    for (let i = important.length - 1; i >= 0; i--) {
      const place = important[i]
      if (bears.has(place)) nets += open[place]
      else if (open[place] > 1) nets++
      const passes = bears.has(place) || open[place] === 1
      if (i && passes) open[meet(important[i - 1], place)]++
      open[place] = 0
    }
    return nets
  }

  return lines.slice(n).map(night).join("\n")
}
