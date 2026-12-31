const mod = 1000000007

function solve(input: string) {
  const [[, k], pockets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const ways = new Int32Array(k + 1)
  const totals = new Int32Array(k + 2)
  ways[0] = 1
  for (const limit of pockets) {
    for (let used = 0; used <= k; used++) {
      totals[used + 1] = (totals[used] + ways[used]) % mod
    }
    for (let used = 0; used <= k; used++) {
      const before = totals[Math.max(0, used - limit)]
      ways[used] = (totals[used + 1] - before + mod) % mod
    }
  }

  return String(ways[k])
}
