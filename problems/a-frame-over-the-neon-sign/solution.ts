function solve(input: string) {
  const [first, text, ...lines] = input.trim().split("\n")
  const n = Number(first.split(" ")[0])
  const same = new Uint8Array(n * n)
  const inside = new Int32Array((n + 1) * n)

  for (let a = n - 1; a >= 0; a--) {
    let count = 0
    for (let b = a; b < n; b++) {
      if (text[a] === text[b] && (b - a < 2 || same[(a + 1) * n + b - 1])) {
        same[a * n + b] = 1
        count++
      }
      inside[a * n + b] = inside[(a + 1) * n + b] + count
    }
  }

  return lines
    .map((line) => {
      const [a, b] = line.split(" ").map(Number)
      return inside[(a - 1) * n + b - 1]
    })
    .join("\n")
}
