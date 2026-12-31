const mod = 1000000007

function solve(input: string) {
  const [limit, line] = input.trim().split("\n")
  const d = Number(line)

  let smaller = new Array<number>(d).fill(0)
  let equal = 0
  for (const border of [...limit].map(Number)) {
    const next = new Array<number>(d).fill(0)
    for (let rest = 0; rest < d; rest++) {
      for (let digit = 0; digit < 10; digit++) {
        const sum = (rest + digit) % d
        next[sum] = (next[sum] + smaller[rest]) % mod
      }
    }
    for (let digit = 0; digit < border; digit++) next[(equal + digit) % d]++
    equal = (equal + border) % d
    smaller = next
  }

  return String((smaller[0] + (equal === 0 ? 1 : 0) - 1 + mod) % mod)
}
