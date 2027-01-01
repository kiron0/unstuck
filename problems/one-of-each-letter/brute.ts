function solve(input: string) {
  const sign = input.trim()
  if (sign.length > 14) throw new Error("The sign is too long for this way")
  const kinds = new Set(sign).size
  let best = "~"
  for (let set = 0; set < 1 << sign.length; set++) {
    const name = [...sign].filter((_, i) => (set >> i) & 1)
    if (name.length !== kinds || new Set(name).size !== kinds) continue
    const word = name.join("")
    if (word < best) best = word
  }
  return best
}
