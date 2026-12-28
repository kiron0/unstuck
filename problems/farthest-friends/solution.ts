function solve(input: string) {
  const [n, ...data] = input.trim().split(/\s+/).map(Number)
  const paths: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let i = 0; i < data.length; i += 3) {
    const [a, b, c] = [data[i], data[i + 1], data[i + 2]]
    paths[a].push(b, c)
    paths[b].push(a, c)
  }

  const above = new Int32Array(n + 1)
  const length = new Int32Array(n + 1)
  const order = [1]
  for (const place of order) {
    for (let i = 0; i < paths[place].length; i += 2) {
      const next = paths[place][i]
      if (next === above[place]) continue
      above[next] = place
      length[next] = paths[place][i + 1]
      order.push(next)
    }
  }

  const deepest = Array<number>(n + 1).fill(0)
  const many = Array<number>(n + 1).fill(1)
  let longest = 0
  let pairs = 0
  for (const place of order.slice(1).reverse()) {
    const up = above[place]
    const far = deepest[place] + length[place]
    if (deepest[up] + far > longest) {
      longest = deepest[up] + far
      pairs = 0
    }
    if (deepest[up] + far === longest) pairs += many[up] * many[place]
    if (far > deepest[up]) {
      deepest[up] = far
      many[up] = many[place]
    } else if (far === deepest[up]) many[up] += many[place]
  }

  return `${longest} ${pairs}`
}
