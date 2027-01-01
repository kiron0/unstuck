function solve(input: string) {
  const [[n], blocks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let top = 0
  for (let i = 0; i < n; i++) {
    if ((i & (n - 1)) === i) top ^= blocks[i]
  }

  return String(top)
}
