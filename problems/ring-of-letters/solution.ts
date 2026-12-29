function solve(input: string) {
  const ring = input.trim()
  const n = ring.length

  let i = 0
  let j = 1
  let k = 0
  while (i < n && j < n && k < n) {
    const one = ring[(i + k) % n]
    const other = ring[(j + k) % n]
    if (one === other) {
      k++
      continue
    }
    if (one > other) i += k + 1
    else j += k + 1
    if (i === j) j++
    k = 0
  }

  const start = Math.min(i, j)
  const count = k === n ? n / Math.abs(i - j) : 1
  return `${start + 1} ${count}`
}
