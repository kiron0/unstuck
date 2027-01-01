const mod = 998244353

function times(x: number, y: number) {
  return (((x * (y >>> 15)) % mod) * 32768 + x * (y & 32767)) % mod
}

function solve(input: string) {
  const [[n], plates] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const [ones, twos, threes] = [1, 2, 3].map((size) => plates.filter((plate) => plate === size).length)

  const inverse = [0, 1]
  for (let i = 2; i <= n; i++) inverse.push(mod - times(Math.floor(mod / i), inverse[mod % i]))

  const average: number[][][] = []
  for (let c = 0; c <= threes; c++) {
    average.push([])
    for (let b = 0; b + c <= n; b++) {
      average[c].push([])
      for (let a = 0; a + b + c <= n; a++) {
        let sum = n
        if (a > 0) sum += a * average[c][b][a - 1]
        if (b > 0) sum += b * average[c][b - 1][a + 1]
        if (c > 0) sum += c * average[c - 1][b + 1][a]
        average[c][b].push(a + b + c > 0 ? times(sum % mod, inverse[a + b + c]) : 0)
      }
    }
  }

  return String(average[threes][twos][ones])
}
