function solve(input: string) {
  const [[n], ...streets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const crossings = Array.from({ length: n + 1 }, (_, i) => i)
  const distance = crossings.map((a) => crossings.map((b) => (a === b ? 0 : Infinity)))
  const ends = new Int32Array(n + 1)
  let total = 0
  for (const [a, b, length] of streets) {
    total += length
    for (const [from, to] of [[a, b], [b, a]]) {
      ends[from]++
      distance[from][to] = Math.min(distance[from][to], length)
    }
  }

  for (let over = 1; over <= n; over++) {
    for (let from = 1; from <= n; from++) {
      for (let to = 1; to <= n; to++) {
        const length = distance[from][over] + distance[over][to]
        if (length < distance[from][to]) distance[from][to] = length
      }
    }
  }

  const odd = crossings.filter((crossing) => ends[crossing] % 2 === 1)
  const extra = new Array<number>(1 << odd.length).fill(Infinity)
  extra[0] = 0
  for (let set = 1; set < extra.length; set++) {
    const first = 31 - Math.clz32(set)
    for (let partner = 0; partner < first; partner++) {
      if (!((set >> partner) & 1)) continue
      const rest = extra[set ^ (1 << first) ^ (1 << partner)]
      extra[set] = Math.min(extra[set], rest + distance[odd[first]][odd[partner]])
    }
  }

  return String(total + extra[extra.length - 1])
}
