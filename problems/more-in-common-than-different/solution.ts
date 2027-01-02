function solve(input: string) {
  const boxes = input.trim().split("\n")[1].split(" ").map(Number)
  const seen = new Array<number>(30).fill(0)
  let pairs = 0
  for (const box of boxes) {
    const highest = Math.floor(Math.log2(box))
    pairs += seen[highest]
    seen[highest]++
  }
  return pairs
}
