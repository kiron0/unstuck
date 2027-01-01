function solve(input: string) {
  const [[n, k, first], behind] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const chain: number[] = []
  for (let ring = first; ring !== 0; ring = behind[ring - 1]) chain.push(ring)
  const sizes = new Array<number>(k).fill(0)
  for (let i = 0; i < n; i++) sizes[i % k]++
  const next = new Array<number>(n).fill(0)
  let place = 0
  const starts = sizes.map((size) => {
    const piece = chain.slice(place, place + size)
    piece.forEach((ring, i) => (next[ring - 1] = piece[i + 1] ?? 0))
    place += size
    return piece[0] ?? 0
  })
  return `${starts.join(" ")}\n${next.join(" ")}`
}
