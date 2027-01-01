function solve(input: string) {
  const [, word, ...papers] = input.trim().split("\n")
  if (word.length > 7 || papers.length > 6) throw new Error("Too many choices for this way")
  const count = (text: string, letter: string) => text.split(letter).length - 1
  const works = (from: number, left: number, pool: string): boolean => {
    if (left === 0) return [...word].every((letter) => count(pool, letter) >= count(word, letter))
    return papers.some((paper, i) => i >= from && works(i, left - 1, pool + paper))
  }
  for (let used = 1; used <= word.length; used++) if (works(0, used, "")) return String(used)
  return "-1"
}
