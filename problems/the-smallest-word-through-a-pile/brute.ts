function solve(input: string) {
  const row = input.trim()
  if (row.length > 11) throw new Error("The word is too long for this way")
  let best = "~"
  const play = (next: number, pile: string, word: string) => {
    if (word.length === row.length) {
      if (word < best) best = word
      return
    }
    if (next < row.length) play(next + 1, pile + row[next], word)
    if (pile) play(next, pile.slice(0, -1), word + pile[pile.length - 1])
  }
  play(0, "", "")
  return best
}
