const prime = 1000000007

function solve(input: string) {
  const [[n, total], ...acts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const sets = 1 << n
  const minutes = new Int32Array(sets)
  const table = new Int32Array(4 * sets)
  table[0] = 1

  let programmes = 0
  for (let used = 0; used < sets; used++) {
    let ways = 0
    for (let last = 0; last <= 3; last++) {
      const count = table[4 * used + last]
      if (count === 0) continue
      ways += count
      acts.forEach(([length, kind], act) => {
        if (kind === last || (used >> act) & 1) return
        const next = used | (1 << act)
        minutes[next] = minutes[used] + length
        table[4 * next + kind] = (table[4 * next + kind] + count) % prime
      })
    }
    if (minutes[used] === total) programmes = (programmes + ways) % prime
  }

  return String(programmes)
}
