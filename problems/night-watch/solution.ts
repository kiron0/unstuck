function solve(input: string) {
  const [[n, m], ...corridors] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  corridors.sort((one, other) => other[1] - one[1])

  const leaving = Array.from({ length: n + 1 }, () => [] as number[])
  const extra = Array<number>(n + 1).fill(0)
  for (const [a, b] of corridors) {
    leaving[a].push(b)
    extra[a]++
    extra[b]--
  }
  const uneven = extra.reduce((sum, value) => sum + Math.abs(value), 0)
  if (extra[1] > 1 || uneven !== 2 * extra[1]) return -1

  const route: number[] = []
  const stack = [1]
  while (stack.length) {
    const room = stack[stack.length - 1]
    if (leaving[room].length) stack.push(leaving[room].pop()!)
    else route.push(stack.pop()!)
  }
  if (route.length <= m) return -1

  return route.reverse().join(" ")
}
