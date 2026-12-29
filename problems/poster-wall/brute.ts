function solve(input: string) {
  const [[n, m, k], ...posters] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m * k > 20000000) throw new Error("Too many cells for this way")
  const layers: number[] = []
  for (let row = 1; row <= n; row++) {
    for (let column = 1; column <= m; column++) {
      layers.push(posters.filter(([r1, c1, r2, c2]) => r1 <= row && row <= r2 && c1 <= column && column <= c2).length)
    }
  }
  const most = layers.reduce((one, other) => Math.max(one, other))
  return `${most} ${layers.filter((count) => count === most).length}`
}
