function solve(input: string) {
  const stamps = [...input.trim()]
  if (stamps.length > 7) throw new Error("Too many orders for this way")
  const found = new Set<string>()
  function go(word: string, rest: string[]) {
    if (word) found.add(word)
    rest.forEach((letter, i) => go(word + letter, rest.filter((_, other) => other !== i)))
  }
  go("", stamps)
  return found.size
}
