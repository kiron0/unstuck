function solve(input: string) {
  const [l, n, ...stops] = input.trim().split(/\s+/).map(Number)
  const places = [...stops, 0, l]
  const order = [n, ...stops.keys()].sort((one, other) => places[one] - places[other]).concat(n + 1)

  const previous = Array<number>(n + 2).fill(n)
  const next = Array<number>(n + 2).fill(n + 1)
  let longest = 0
  let count = 0
  const look = (from: number, to: number) => {
    const stretch = places[to] - places[from]
    if (stretch > longest) [longest, count] = [stretch, 0]
    if (stretch === longest) count++
  }

  for (let i = 0; i <= n; i++) {
    next[order[i]] = order[i + 1]
    previous[order[i + 1]] = order[i]
    look(order[i], order[i + 1])
  }

  const answers = Array<string>(n)
  for (let stop = n - 1; stop >= 0; stop--) {
    answers[stop] = `${longest} ${count}`
    const before = previous[stop]
    const after = next[stop]
    next[before] = after
    previous[after] = before
    look(before, after)
  }

  return answers.join("\n")
}
