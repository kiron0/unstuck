const MOD = 1000000007
const multiply = (x: number, y: number) => (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD

function solve(input: string) {
  const [[n], sides] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const inverse = [0, 1]
  for (let i = 2; i < n; i++) inverse.push(MOD - multiply(Math.floor(MOD / i), inverse[MOD % i]))

  const sums = new Array<number>(n + 1).fill(0)
  let throws = 0
  for (let square = n - 1; square > 0; square--) {
    const most = sides[square - 1]
    const later = sums[square + 1] - (sums[square + most + 1] ?? 0) + MOD
    throws = multiply((most + 1 + later) % MOD, inverse[most])
    sums[square] = (sums[square + 1] + throws) % MOD
  }
  return throws
}
