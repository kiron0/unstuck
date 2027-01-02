function solve(input: string) {
  const [, ...names] = input.trim().split("\n")
  if (names.length > 13) throw new Error("Too many groups for this way")
  let best = 0
  for (let group = 1; group < 2 ** names.length; group++) {
    const kept = names.filter((_, i) => group & (1 << i))
    if (kept.length > best && kept.every((name) => kept.filter((other) => name.includes(other)).length === 1)) best = kept.length
  }
  return best
}
