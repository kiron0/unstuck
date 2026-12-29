function solve(input: string) {
  const [first, , ...words] = input.trim().split("\n")
  const [start, goal] = first.split(" ")
  const patterns = (word: string) => [...word].map((_, i) => `${word.slice(0, i)}?${word.slice(i + 1)}`)

  const boxes = new Map<string, string[]>()
  for (const word of words) {
    for (const pattern of patterns(word)) {
      const box = boxes.get(pattern)
      if (box) box.push(word)
      else boxes.set(pattern, [word])
    }
  }

  const days = new Map([[start, 0]])
  const open = [start]
  while (open.length) {
    const word = open.shift()!
    for (const pattern of patterns(word)) {
      for (const next of boxes.get(pattern) ?? []) {
        if (days.has(next)) continue
        days.set(next, days.get(word)! + 1)
        open.push(next)
      }
    }
  }

  return days.get(goal) ?? -1
}
