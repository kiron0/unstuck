function solve(input: string) {
  const [, piles] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const copies = new Map<number, number>()
  for (const size of piles) copies.set(size, (copies.get(size) ?? 0) + 1)
  const largest = Math.max(...copies.keys())

  const value = new Int32Array(largest + 1)
  const seen = new Int32Array(1024)
  for (let size = 1; size <= largest; size++) {
    for (let part = 1; part < size - part; part++) seen[value[part] ^ value[size - part]] = size
    while (seen[value[size]] === size) value[size]++
  }

  const total = piles.reduce((all, size) => all ^ value[size], 0)
  let moves = 0
  for (const [size, count] of copies) {
    const wanted = total ^ value[size]
    for (let part = 1; part < size - part; part++) {
      if ((value[part] ^ value[size - part]) === wanted) moves += count
    }
  }

  return String(moves)
}
