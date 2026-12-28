function solve(input: string) {
  const [, start, ...hands] = input.trim().split(/\s+/).map(Number)
  const next = [0, ...hands]

  let slow = start
  let fast = start
  while (next[next[fast]]) {
    slow = next[slow]
    fast = next[next[fast]]
  }

  let at = next[slow]
  next[slow] = 0
  let back = 0
  while (at) {
    const ahead = next[at]
    next[at] = back
    back = at
    at = ahead
  }

  const order: number[] = []
  let front = start
  while (front) {
    order.push(front)
    front = next[front]
    if (!back) continue
    order.push(back)
    back = next[back]
  }

  return order.join(" ")
}
