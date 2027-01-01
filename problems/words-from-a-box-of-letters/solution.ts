function solve(input: string) {
  const [, box, values, ...words] = input.trim().split("\n")
  const points = values.split(" ").map(Number)
  const left = new Array<number>(26).fill(0)
  const place = (letter: string) => letter.charCodeAt(0) - 97

  function change(word: string, amount: number) {
    for (const letter of word) left[place(letter)] += amount
  }

  change(box, 1)
  const worth = words.map((word) => [...word].reduce((sum, letter) => sum + points[place(letter)], 0))
  let best = 0

  function visit(i: number, sum: number) {
    best = Math.max(best, sum)
    if (i === words.length) return
    change(words[i], -1)
    if (left.every((count) => count >= 0)) visit(i + 1, sum + worth[i])
    change(words[i], 1)
    visit(i + 1, sum)
  }

  visit(0, 0)
  return best
}
