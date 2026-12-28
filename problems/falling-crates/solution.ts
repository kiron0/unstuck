function solve(input: string) {
  const [n, w, ...crates] = input.trim().split(/\s+/).map(Number)
  const highest = new Float64Array(4 * w)
  const mark = new Float64Array(4 * w)
  let [from, to, top] = [0, 0, 0]

  const ask = (part: number, low: number, high: number): number => {
    if (to < low || high < from) return 0
    if (from <= low && high <= to) return highest[part]
    const middle = (low + high) >> 1
    return Math.max(mark[part], ask(2 * part, low, middle), ask(2 * part + 1, middle + 1, high))
  }
  const store = (part: number, low: number, high: number) => {
    if (to < low || high < from) return
    highest[part] = Math.max(highest[part], top)
    if (from <= low && high <= to) {
      mark[part] = top
      return
    }
    const middle = (low + high) >> 1
    store(2 * part, low, middle)
    store(2 * part + 1, middle + 1, high)
  }

  const tops: number[] = []
  for (let i = 0; i < 3 * n; i += 3) {
    from = crates[i]
    to = crates[i + 1]
    top = ask(1, 1, w) + crates[i + 2]
    store(1, 1, w)
    tops.push(top)
  }

  return tops.join("\n")
}
