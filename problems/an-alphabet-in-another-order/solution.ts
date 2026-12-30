function solve(input: string) {
  const [, ...words] = input.trim().split("\n")
  const left = [...new Set(words.join(""))].sort()
  const before = new Map(left.map((letter) => [letter, new Set<string>()]))

  for (let i = 1; i < words.length; i++) {
    const word = words[i - 1]
    const next = words[i]
    let at = 0
    while (at < word.length && word[at] === next[at]) at++
    if (at === next.length && at < word.length) return "wrong"
    if (at < word.length) before.get(next[at])!.add(word[at])
  }

  let order = ""
  while (left.length) {
    const free = left.findIndex((letter) => !left.some((other) => before.get(letter)!.has(other)))
    if (free < 0) return "wrong"
    order += left.splice(free, 1)[0]
  }

  return order
}
