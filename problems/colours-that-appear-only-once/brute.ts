function solve(input: string) {
  const [[n, first], colours, behind] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("The chain is too long for this way")
  const left: number[] = []
  for (let ring = first; ring; ring = behind[ring - 1]) {
    if (colours.filter((colour) => colour === colours[ring - 1]).length === 1) left.push(ring)
  }
  return left.length > 0 ? left.join(" ") : "0"
}
