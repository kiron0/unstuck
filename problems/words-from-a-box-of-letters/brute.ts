function solve(input: string) {
  const [, box, values, ...words] = input.trim().split("\n")
  if (words.length > 10) throw new Error("Too many choices for this way")
  const points = values.split(" ").map(Number)
  let best = 0
  for (let set = 0; set < 2 ** words.length; set++) {
    const laid = words.filter((_, i) => (set >> i) & 1).join("")
    const count = (text: string, letter: string) => text.split(letter).length - 1
    if ([...laid].some((letter) => count(laid, letter) > count(box, letter))) continue
    best = Math.max(best, [...laid].reduce((sum, letter) => sum + points[letter.charCodeAt(0) - 97], 0))
  }
  return best
}
