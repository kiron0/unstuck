function solve(input: string) {
  const [a, b] = input.trim().split(" ").map(Number)
  const root = Math.floor(Math.sqrt(b))
  const small = new Uint8Array(root + 1)
  const roll = new Uint8Array(b - a + 1)
  if (a === 1) roll[0] = 1

  for (let prime = 2; prime <= root; prime++) {
    if (small[prime]) continue
    for (let i = prime * prime; i <= root; i += prime) small[i] = 1
    const first = Math.max(prime, Math.ceil(a / prime)) * prime
    for (let i = first - a; i < roll.length; i += prime) roll[i] = 1
  }

  let winners = 0
  let row = 0
  let longest = 0
  for (const out of roll) {
    row = out ? row + 1 : 0
    longest = Math.max(longest, row)
    winners += 1 - out
  }
  return `${winners} ${longest}`
}
