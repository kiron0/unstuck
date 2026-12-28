function solve(input: string) {
  const [[n], ...clean] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const cost = Array<number>(2 ** n * n).fill(Infinity)
  for (let first = 0; first < n; first++) cost[2 ** first * n + first] = 0

  for (let set = 1; set < 2 ** n; set++) {
    for (let last = 0; last < n; last++) {
      const spent = cost[set * n + last]
      if (spent === Infinity) continue
      for (let next = 0; next < n; next++) {
        if ((set >> next) & 1) continue
        const state = (set | (1 << next)) * n + next
        cost[state] = Math.min(cost[state], spent + clean[last][next])
      }
    }
  }

  return Math.min(...cost.slice(-n))
}
