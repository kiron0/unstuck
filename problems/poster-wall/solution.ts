function solve(input: string) {
  const [[n, m], ...posters] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const width = m + 1
  const change = new Int32Array((n + 1) * width)
  for (const [r1, c1, r2, c2] of posters) {
    change[(r1 - 1) * width + c1 - 1]++
    change[(r1 - 1) * width + c2]--
    change[r2 * width + c1 - 1]--
    change[r2 * width + c2]++
  }

  const layers = new Int32Array(m)
  let most = 0
  let cells = 0
  for (let row = 0; row < n; row++) {
    let sum = 0
    for (let column = 0; column < m; column++) {
      sum += change[row * width + column]
      layers[column] += sum
      if (layers[column] > most) [most, cells] = [layers[column], 0]
      if (layers[column] === most) cells++
    }
  }

  return `${most} ${cells}`
}
