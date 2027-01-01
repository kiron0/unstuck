function solve(input: string) {
  const [[length], inside] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const marks = [0, ...inside, length]
  const size = marks.length
  const cost = new Float64Array(size * size)
  const best = new Int32Array(size * size)

  for (let from = 0; from + 2 < size; from++) {
    cost[from * size + from + 2] = marks[from + 2] - marks[from]
    best[from * size + from + 2] = from + 1
  }

  for (let parts = 3; parts < size; parts++) {
    for (let from = 0; from + parts < size; from++) {
      const to = from + parts
      const first = best[from * size + to - 1]
      const last = best[(from + 1) * size + to]
      let lowest = Infinity
      for (let cut = first; cut <= last; cut++) {
        const sum = cost[from * size + cut] + cost[cut * size + to]
        if (sum < lowest) {
          lowest = sum
          best[from * size + to] = cut
        }
      }
      cost[from * size + to] = lowest + marks[to] - marks[from]
    }
  }

  return String(cost[size - 1])
}
