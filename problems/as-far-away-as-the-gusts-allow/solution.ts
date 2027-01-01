const half = ([x, y]: number[]) => Number(y < 0 || (y === 0 && x < 0))

function turn(a: number[], b: number[]) {
  return half(a) - half(b) || a[1] * b[0] - a[0] * b[1]
}

function solve(input: string) {
  const [[n], ...gusts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  gusts.sort(turn)
  let farthest = 0

  for (let start = 0; start < n; start++) {
    let x = 0
    let y = 0
    for (let count = 0; count < n; count++) {
      const gust = gusts[(start + count) % n]
      x += gust[0]
      y += gust[1]
      farthest = Math.max(farthest, x * x + y * y)
    }
  }

  return farthest
}
