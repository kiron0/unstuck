function solve(input: string) {
  const word = input.trim()
  const used = new Set<string>()
  let best = 0

  function cut(start: number) {
    if (used.size + word.length - start <= best) return
    if (start === word.length) best = used.size
    for (let end = start + 1; end <= word.length; end++) {
      const piece = word.slice(start, end)
      if (used.has(piece)) continue
      used.add(piece)
      cut(end)
      used.delete(piece)
    }
  }

  cut(0)
  return best
}
