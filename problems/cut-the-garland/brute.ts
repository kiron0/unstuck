function solve(input: string) {
  const garland = input.trim()
  const n = garland.length
  if (n > 16) throw new Error("The garland is too long for this way")
  let least = Infinity
  let ways = 0
  for (let set = 0; set < 1 << (n - 1); set++) {
    const pieces = [""]
    for (let i = 0; i < n; i++) {
      pieces[pieces.length - 1] += garland[i]
      if (i < n - 1 && (set >> i) & 1) pieces.push("")
    }
    if (pieces.some((piece) => piece !== piece.split("").reverse().join(""))) continue
    if (pieces.length < least) [least, ways] = [pieces.length, 0]
    if (pieces.length === least) ways++
  }
  return `${least - 1} ${ways}`
}
