function solve(input: string) {
  const [[n], growsOn] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const below = [0, 0, ...growsOn]
  const above: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let knot = 2; knot <= n; knot++) above[below[knot]].push(knot)
  const order = [1]
  for (const knot of order) order.push(...above[knot])

  const sizes = new Array<number>(n + 1).fill(1)
  const scores = new Array<number>(n + 1).fill(1)
  for (const knot of order.reverse()) {
    scores[knot] *= Math.max(1, n - sizes[knot])
    sizes[below[knot]] += sizes[knot]
    scores[below[knot]] *= sizes[knot]
  }

  scores[0] = 0
  const best = scores.reduce((most, score) => Math.max(most, score), 0)
  return `${best} ${scores.filter((score) => score === best).length}`
}
