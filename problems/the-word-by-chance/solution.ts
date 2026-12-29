const MOD = 1000000007n

function solve(input: string) {
  const [word, keys] = input.trim().split("\n")
  const m = word.length

  let table = Array.from({ length: m }, () => Array<bigint>(m).fill(0n))
  for (let state = 0; state < m; state++) {
    for (const letter of "abcdefghijklmnopqrstuvwxyz") {
      let next = state + 1
      while (!(word.slice(0, state) + letter).endsWith(word.slice(0, next))) next--
      if (next < m) table[state][next]++
    }
  }

  let without: bigint[][] = [table[0].map((_, i) => (i ? 0n : 1n))]
  let all = 1n
  let choices = 26n
  for (let n = BigInt(keys); n; n /= 2n) {
    if (n % 2n) {
      without = multiply(without, table)
      all = (all * choices) % MOD
    }
    table = multiply(table, table)
    choices = (choices * choices) % MOD
  }

  const sum = without[0].reduce((total, texts) => total + texts, 0n)
  return (((all - sum) % MOD) + MOD) % MOD
}

function multiply(one: bigint[][], other: bigint[][]) {
  return one.map((row) => other[0].map((_, j) => row.reduce((sum, value, k) => sum + value * other[k][j], 0n) % MOD))
}
