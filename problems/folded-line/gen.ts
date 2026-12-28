function hands(line: number[]) {
  const next = Array<number>(line.length).fill(0)
  line.forEach((dancer, i) => (next[dancer - 1] = line[i + 1] ?? 0))
  return `${line.length} ${line[0]}\n${next.join(" ")}`
}

function build(random: Random, n: number) {
  const line = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[line[i], line[j]] = [line[j], line[i]]
  }
  return hands(line)
}

function small(random: Random) {
  return build(random, random(1, 11))
}

function large(random: Random) {
  return build(random, 200000)
}

function edges(random: Random) {
  const rising = Array.from({ length: 200000 }, (_, i) => i + 1)
  return ["1 1\n0", "2 1\n2 0", "2 2\n0 1", "3 3\n0 1 2", "4 1\n2 3 4 0", hands(rising), hands([...rising].reverse()), hands(rising.slice(0, -1)), build(random, 199999)]
}
