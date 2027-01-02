function solve(input: string) {
  const lines = input.trim().split("\n")
  const signs = lines.slice(1, -1)
  const text = lines[lines.length - 1]
  const width = signs[0].length
  const needed = new Map<string, number>()
  for (const sign of signs) needed.set(sign, (needed.get(sign) ?? 0) + 1)

  let places = 0
  for (let beginning = 0; beginning < width; beginning++) {
    const inside = new Map<string, number>()
    let left = beginning
    for (let right = beginning; right + width <= text.length; right += width) {
      const word = text.slice(right, right + width)
      inside.set(word, (inside.get(word) ?? 0) + 1)
      while (inside.get(word)! > (needed.get(word) ?? 0)) {
        const first = text.slice(left, left + width)
        inside.set(first, inside.get(first)! - 1)
        left += width
      }
      if (right + width - left === signs.length * width) places++
    }
  }
  return places
}
