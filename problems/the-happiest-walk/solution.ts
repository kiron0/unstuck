function solve(input: string) {
  const scale = 2 ** 18
  const [n, ...data] = input.trim().split(/\s+/).map(Number)
  const joined: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let i = n; i < data.length; i += 2) {
    joined[data[i]].push(data[i + 1])
    joined[data[i + 1]].push(data[i])
  }

  const above = new Int32Array(n + 1)
  const order = [1]
  for (const place of order) {
    for (const next of joined[place]) {
      if (next === above[place]) continue
      above[next] = place
      order.push(next)
    }
  }

  const first = new Float64Array(n + 1)
  const second = new Float64Array(n + 1)
  let best = -Infinity
  for (const place of order.reverse()) {
    const own = data[place - 1] * scale - 1
    const whole = own + first[place] + second[place]
    if (whole > best) best = whole
    const way = own + first[place]
    const top = above[place]
    if (way > first[top]) {
      second[top] = first[top]
      first[top] = way
    } else if (way > second[top]) second[top] = way
  }

  const sum = Math.ceil(best / scale)
  return `${sum} ${sum * scale - best}`
}
