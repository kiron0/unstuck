const PRIME = 1000003

function power(base: number, exponent: number) {
  let result = 1
  while (exponent > 0) {
    if (exponent % 2 === 1) result = (result * base) % PRIME
    base = (base * base) % PRIME
    exponent = Math.floor(exponent / 2)
  }
  return result
}

function solve(input: string) {
  const [[n, m], ...tests] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let used = 0

  for (let column = 0; column < m && used < n; column++) {
    let chosen = used
    while (chosen < n && tests[chosen][column] === 0) chosen++
    if (chosen >= n) continue

    const partner = power(tests[chosen][column], PRIME - 2)
    const test = tests[chosen].map((value) => (value * partner) % PRIME)
    tests[chosen] = tests[used]
    tests[used] = test

    for (let row = 0; row < n; row++) {
      if (row === used || tests[row][column] === 0) continue
      const times = PRIME - tests[row][column]
      tests[row] = tests[row].map((value, i) => (value + times * test[i]) % PRIME)
    }
    used++
  }

  if (tests.slice(used).some((test) => test[m] !== 0)) return "none"
  if (used < m) return `many ${m - used}`
  return tests.slice(0, m).map((test) => test[m]).join(" ")
}
