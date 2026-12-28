const M = 1000000007

function times(a: number, b: number) {
  return ((((a >> 16) * b) % M) * 65536 + (a & 65535) * b) % M
}

function solve(input: string) {
  const [h, w, n, ...data] = input.trim().split(/\s+/).map(Number)
  const closed = Array.from({ length: n }, (_, i) => [data[2 * i] - 1, data[2 * i + 1] - 1])
  closed.sort((one, other) => one[0] - other[0] || one[1] - other[1])
  closed.push([h - 1, w - 1])

  const factorial = [1]
  const inverse = [1, 1]
  for (let i = 1; i < h + w; i++) {
    factorial.push(times(factorial[i - 1], i))
    if (i > 1) inverse.push(M - times(Math.floor(M / i), inverse[M % i]))
  }
  for (let i = 1; i < h + w; i++) inverse[i] = times(inverse[i], inverse[i - 1])
  const ways = (down: number, right: number) =>
    times(factorial[down + right], times(inverse[down], inverse[right]))

  const first: number[] = []
  closed.forEach(([row, column], i) => {
    let count = ways(row, column)
    for (let j = 0; j < i; j++) {
      const [r, c] = closed[j]
      if (c <= column) count += M - times(first[j], ways(row - r, column - c))
    }
    first.push(count % M)
  })

  return first[n]
}
