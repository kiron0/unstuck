function solve(input: string) {
  const [size, ...park] = input.trim().split("\n")
  const [, m] = size.split(" ").map(Number)

  const bars = new Int32Array(m + 1)
  let most = 0
  for (const row of park) {
    for (let col = 0; col < m; col++) bars[col] = row[col] === "." ? bars[col] + 1 : 0
    most = Math.max(most, largest(bars))
  }

  return most
}

function largest(bars: Int32Array) {
  const heights: number[] = []
  const from: number[] = []
  let size = 0
  let most = 0
  for (let col = 0; col < bars.length; col++) {
    let start = col
    while (size && heights[size - 1] > bars[col]) {
      size--
      most = Math.max(most, heights[size] * (col - from[size]))
      start = from[size]
    }
    heights[size] = bars[col]
    from[size] = start
    size++
  }
  return most
}
