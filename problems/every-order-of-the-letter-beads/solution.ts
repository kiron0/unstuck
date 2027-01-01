function solve(input: string) {
  const beads = input.trim()
  const counts = new Map<string, number>()
  for (const letter of beads) counts.set(letter, (counts.get(letter) ?? 0) + 1)
  const kinds = [...counts.keys()].sort()
  const words: string[] = []

  function build(word: string) {
    if (word.length === beads.length) {
      words.push(word)
      return
    }
    for (const letter of kinds) {
      const left = counts.get(letter)!
      if (left === 0) continue
      counts.set(letter, left - 1)
      build(word + letter)
      counts.set(letter, left)
    }
  }

  build("")
  return [words.length, ...words].join("\n")
}
