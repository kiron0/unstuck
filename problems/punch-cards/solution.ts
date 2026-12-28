function solve(input: string) {
  const [n, ...cards] = input.trim().split(/\s+/).map(Number)

  let total = 0
  for (let place = 0; place < 30; place++) {
    let holes = 0
    for (const card of cards) holes += (card >> place) & 1
    total += holes * (n - holes)
  }

  return total
}
