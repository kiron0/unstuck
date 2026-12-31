const MOD = 1000000007

function solve(input: string) {
  const [n, k] = input.trim().split(" ").map(Number)
  let before = new Int32Array(k + 1)
  before[0] = 1

  for (let person = 2; person <= n; person++) {
    const lines = new Int32Array(k + 1)
    let window = 0
    for (let j = 0; j <= k; j++) {
      window += before[j]
      if (j >= person) window -= before[j - person]
      window = (window + MOD) % MOD
      lines[j] = window
    }
    before = lines
  }

  return before[k]
}
