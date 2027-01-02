function solve(input: string) {
  const [, ...words] = input.trim().split("\n")
  const points = new Map<string, number>()
  const endings = [0]
  let pairs = 0
  for (const word of words) {
    let point = 0
    for (let i = 0; i < word.length; i++) {
      const step = `${point} ${word[i]}${word[word.length - 1 - i]}`
      const next = points.get(step) ?? endings.length
      if (next === endings.length) {
        points.set(step, next)
        endings.push(0)
      }
      point = next
      pairs += endings[point]
    }
    endings[point]++
  }
  return pairs
}
