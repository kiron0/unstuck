function solve(input: string) {
  const lines = input.trim().split("\n")
  const signs = lines.slice(1, -1)
  const text = lines[lines.length - 1]
  const width = signs[0].length
  const total = signs.length * width
  if (text.length * signs.length > 300000) throw new Error("Too many words for this way")
  const sorted = [...signs].sort().join(" ")
  let places = 0
  for (let start = 0; start + total <= text.length; start++) {
    const words = signs.map((_, i) => text.slice(start + i * width, start + (i + 1) * width))
    if (words.sort().join(" ") === sorted) places++
  }
  return places
}
