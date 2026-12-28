function solve(input: string) {
  const [n, ...rowers] = input.trim().split(/\s+/).map(Number)
  const sum = [0]
  for (const rower of rowers) sum.push(sum[sum.length - 1] + rower)
  rowers.push(0)

  const stack: number[] = []
  let best = 0
  for (let next = 0; next <= n; next++) {
    while (stack.length && rowers[stack[stack.length - 1]] >= rowers[next]) {
      const top = stack.pop()!
      const left = stack.length ? stack[stack.length - 1] + 1 : 0
      best = Math.max(best, rowers[top] * (sum[next] - sum[left]))
    }
    stack.push(next)
  }

  return best
}
