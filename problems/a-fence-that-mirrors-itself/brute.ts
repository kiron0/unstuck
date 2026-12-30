function solve(input: string) {
  const [[n], colours] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14) throw new Error("Too many planks for this way")
  let longest = 0
  for (let set = 1; set < 2 ** n; set++) {
    const stay = colours.filter((_, i) => (set >> i) & 1)
    if (stay.every((colour, i) => colour === stay[stay.length - 1 - i])) longest = Math.max(longest, stay.length)
  }
  return n - longest
}
