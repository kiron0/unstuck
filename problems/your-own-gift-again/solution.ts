const mod = 1000000007

function times(a: number, b: number) {
  return (((a * (b >>> 16)) % mod) * 65536 + a * (b & 65535)) % mod
}

function power(base: number, exponent: number) {
  let result = 1
  for (; exponent > 0; exponent >>= 1) {
    if (exponent & 1) result = times(result, base)
    base = times(base, base)
  }
  return result
}

function solve(input: string) {
  const [, ...parties] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const most = parties.reduce((top, [n]) => Math.max(top, n), 2)

  const away = [1, 0, 1]
  const factorial = [1, 1, 2]
  for (let m = 3; m <= most; m++) {
    away.push(times(m - 1, away[m - 1] + away[m - 2]))
    factorial.push(times(factorial[m - 1], m))
  }

  const inverse = new Array<number>(most + 1)
  inverse[most] = power(factorial[most], mod - 2)
  for (let m = most; m > 0; m--) inverse[m - 1] = times(inverse[m], m)

  return parties
    .map(([n, k]) => {
      const choices = times(factorial[n], times(inverse[k], inverse[n - k]))
      return times(choices, away[n - k])
    })
    .join("\n")
}
