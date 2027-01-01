function solve(input: string) {
  const [[n], parents, questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const from = [0, 0, ...parents]
  const inside: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let hall = 2; hall <= n; hall++) inside[from[hall]].push(hall)

  const order: number[] = []
  const places = new Int32Array(n + 1)
  const depths = new Int32Array(n + 1)
  const waiting = [1]
  while (waiting.length > 0) {
    const hall = waiting.pop()!
    places[hall] = order.length
    order.push(hall)
    for (const next of inside[hall]) {
      depths[next] = depths[hall] + 1
      waiting.push(next)
    }
  }

  const sizes = new Int32Array(n + 1).fill(1)
  for (let i = n - 1; i > 0; i--) sizes[from[order[i]]] += sizes[order[i]]

  const fromFront = new Int32Array(n + 1)
  const fromBack = new Int32Array(n + 1)
  for (let i = 0; i < n; i++) fromFront[i + 1] = Math.max(fromFront[i], depths[order[i]])
  for (let i = n - 1; i >= 0; i--) fromBack[i] = Math.max(fromBack[i + 1], depths[order[i]])

  return questions
    .map((hall) => {
      const place = places[hall]
      const behind = fromBack[place + sizes[hall]]
      return Math.max(fromFront[place], behind)
    })
    .join(" ")
}
