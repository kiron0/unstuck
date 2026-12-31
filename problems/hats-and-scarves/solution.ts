function transform(real: Float64Array, imaginary: Float64Array) {
  const size = real.length
  for (let i = 1, j = 0; i < size; i++) {
    let bit = size >> 1
    for (; j & bit; bit >>= 1) j ^= bit
    j ^= bit
    if (i >= j) continue
    ;[real[i], real[j]] = [real[j], real[i]]
    ;[imaginary[i], imaginary[j]] = [imaginary[j], imaginary[i]]
  }

  const cosine = Float64Array.from({ length: size / 2 }, (_, i) => Math.cos((2 * Math.PI * i) / size))
  const sine = Float64Array.from({ length: size / 2 }, (_, i) => Math.sin((2 * Math.PI * i) / size))
  for (let half = 1; half < size; half *= 2) {
    const step = size / 2 / half
    for (let start = 0; start < size; start += 2 * half) {
      for (let i = 0; i < half; i++) {
        const one = start + i
        const other = one + half
        const c = cosine[i * step]
        const s = sine[i * step]
        const x = real[other] * c - imaginary[other] * s
        const y = real[other] * s + imaginary[other] * c
        real[other] = real[one] - x
        imaginary[other] = imaginary[one] - y
        real[one] += x
        imaginary[one] += y
      }
    }
  }
}

function solve(input: string) {
  const [[k], hats, scarves] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let size = 1
  while (size < 2 * k + 1) size *= 2
  const real = new Float64Array(size)
  const imaginary = new Float64Array(size)
  for (const price of hats) real[price]++
  for (const price of scarves) imaginary[price]++

  transform(real, imaginary)
  for (let i = 0; i < size; i++) {
    const [x, y] = [real[i], imaginary[i]]
    real[i] = x * x - y * y
    imaginary[i] = 2 * x * y
  }
  transform(real, imaginary)

  return Array.from({ length: 2 * k - 1 }, (_, i) => Math.round(Math.abs(imaginary[size - 2 - i]) / size / 2)).join(" ")
}
