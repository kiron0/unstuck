function solve(input: string) {
  const [, g, ...lengths] = input.trim().split(/\s+/).map(Number)

  const most = 200000
  const ribbons = new Int32Array(most + 1)
  for (const length of lengths) ribbons[length]++

  const together = new Float64Array(most + 1)
  const exact = new Float64Array(most + 1)
  for (let size = most - (most % g); size >= g; size -= g) {
    let count = 0
    for (let multiple = size; multiple <= most; multiple += size) count += ribbons[multiple]
    together[size] = (count * (count - 1)) / 2
    let pairs = together[size]
    for (let multiple = 2 * size; multiple <= most; multiple += size) {
      pairs -= exact[multiple]
    }
    exact[size] = pairs
  }

  return exact[g]
}
