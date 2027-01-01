function solve(input: string) {
  const word = input.trim()
  if (word.length > 13) throw new Error("Too many cuts for this way")
  let best = 0
  for (let cuts = 0; cuts < 2 ** (word.length - 1); cuts++) {
    const strip = [...word].map((letter, i) => (i > 0 && (cuts >> (i - 1)) & 1 ? ` ${letter}` : letter)).join("")
    const pieces = strip.split(" ")
    if (new Set(pieces).size === pieces.length) best = Math.max(best, pieces.length)
  }
  return best
}
