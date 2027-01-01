function solve(input: string) {
  const n = Number(input.trim())
  if (Math.abs(n) > 20000) throw new Error("The number is too large for this way")
  for (let set = 0; set < 2 ** 18; set++) {
    let total = 0
    for (let i = 0; 2 ** i <= set; i++) if ((set >> i) & 1) total += (-2) ** i
    if (total === n) return set.toString(2)
  }
  return ""
}
