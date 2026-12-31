function solve(input: string) {
  const [[n, m], ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const mod = 1000000007
  const width = m + 2
  const heights = new Int32Array(width * (n + 2))
  const fields: number[] = []
  for (let row = 1; row <= n; row++) {
    for (let column = 1; column <= m; column++) {
      const field = row * width + column
      heights[field] = rows[row - 1][column - 1]
      fields.push(field)
    }
  }
  fields.sort((a, b) => heights[b] - heights[a])

  const longest = new Int32Array(heights.length)
  const walks = new Int32Array(heights.length)
  let best = 0
  let total = 0
  for (const field of fields) {
    let rest = 0
    let count = 1
    for (const next of [field - 1, field + 1, field - width, field + width]) {
      if (heights[next] <= heights[field]) continue
      if (longest[next] > rest) {
        rest = longest[next]
        count = 0
      }
      if (longest[next] === rest) count = (count + walks[next]) % mod
    }
    longest[field] = rest + 1
    walks[field] = count

    if (longest[field] > best) {
      best = longest[field]
      total = 0
    }
    if (longest[field] === best) total = (total + count) % mod
  }

  return `${best} ${total}`
}
