function solve(input: string) {
  const [first, name] = input.trim().split("\n")
  const [n, m] = first.split(" ").map(Number)
  if (n > 14) throw new Error("Too many letters for this way")
  let best = ""
  for (let set = 0; set < 2 ** n; set++) {
    const short = [...name].filter((_, i) => (set >> i) & 1).join("")
    if (short.length === m && (!best || short < best)) best = short
  }
  return best
}
