function solve(input: string) {
  const strip = input.trim()
  const n = strip.length
  if (n > 5000) throw new Error("The strip is too long for this way")
  let first = n
  let longest = 0
  let parts = 0
  for (let sum = 0; sum <= 2 * n - 2; sum++) {
    let from = Math.floor(sum / 2)
    let to = sum - from
    while (from >= 0 && to < n && strip[from] === strip[to]) {
      parts++
      from--
      to++
    }
    const length = to - from - 1
    if (length > longest || (length === longest && from + 1 < first)) [longest, first] = [length, from + 1]
  }
  return `${first + 1} ${longest} ${parts}`
}
