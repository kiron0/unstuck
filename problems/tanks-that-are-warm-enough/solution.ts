function solve(input: string) {
  const [, second, ...lines] = input.trim().split("\n")
  const tanks = second.split(" ").map(Number)
  const events = lines.map((line) => {
    const [kind, a, b] = line.split(" ")
    return { kind, a: Number(a), b: Number(b) }
  })

  const all = events.filter(({ kind }) => kind === "set").map(({ b }) => b)
  const values = [...new Set(tanks.concat(all))].sort((one, other) => one - other)
  const tree = new Int32Array(values.length + 1)

  const below = (value: number) => {
    let from = 0
    let to = values.length
    while (from < to) {
      const middle = (from + to) >> 1
      if (values[middle] < value) from = middle + 1
      else to = middle
    }
    return from
  }

  const change = (value: number, by: number) => {
    for (let at = below(value) + 1; at < tree.length; at += at & -at) tree[at] += by
  }

  const tanksIn = (places: number) => {
    let sum = 0
    for (let at = places; at; at -= at & -at) sum += tree[at]
    return sum
  }

  for (const tank of tanks) change(tank, 1)
  const answers: number[] = []
  for (const { kind, a, b } of events) {
    if (kind === "ask") {
      answers.push(tanksIn(below(b + 1)) - tanksIn(below(a)))
    } else {
      change(tanks[a - 1], -1)
      change(b, 1)
      tanks[a - 1] = b
    }
  }
  return answers.join("\n")
}
