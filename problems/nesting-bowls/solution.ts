function solve(input: string) {
  const [n, ...sizes] = input.trim().split(/\s+/).map(Number)
  const bowls = Array.from({ length: n }, (_, i) => ({ width: sizes[2 * i], height: sizes[2 * i + 1] }))

  bowls.sort((a, b) => a.width - b.width || b.height - a.height)

  const ends: number[] = []
  for (const { height } of bowls) {
    let low = 0
    let high = ends.length
    while (low < high) {
      const middle = (low + high) >> 1
      if (ends[middle] >= height) high = middle
      else low = middle + 1
    }
    ends[low] = height
  }

  return ends.length
}
