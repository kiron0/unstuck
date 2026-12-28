function solve(input: string) {
  const [n, ...cards] = input.trim().split(/\s+/).map(Number)
  let total = 0
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      for (let different = cards[i] ^ cards[j]; different; different >>= 1) total += different & 1
    }
  }
  return total
}
