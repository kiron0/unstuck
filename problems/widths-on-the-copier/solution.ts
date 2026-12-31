function solve(input: string) {
  const [[n, k], factors] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const widths = [1]
  const fingers = new Int32Array(k)
  const offers = new Float64Array(k)

  while (widths.length < n) {
    let next = Infinity
    for (let i = 0; i < k; i++) {
      offers[i] = factors[i] * widths[fingers[i]]
      next = Math.min(next, offers[i])
    }
    widths.push(next)
    for (let i = 0; i < k; i++) if (offers[i] === next) fingers[i]++
  }

  return widths[n - 1]
}
