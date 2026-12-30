function solve(input: string) {
  const [[n, m], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 40000) throw new Error("Too many paths for this way")
  let shortest = Infinity
  paths.forEach(([start, end], closed) => {
    const steps = new Array<number>(n + 1).fill(Infinity)
    steps[start] = 0
    for (let round = 0; round < n; round++) {
      paths.forEach(([a, b], i) => {
        if (i === closed) return
        steps[a] = Math.min(steps[a], steps[b] + 1)
        steps[b] = Math.min(steps[b], steps[a] + 1)
      })
    }
    shortest = Math.min(shortest, steps[end] + 1)
  })
  return shortest === Infinity ? -1 : shortest
}
