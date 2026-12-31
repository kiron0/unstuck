function solve(input: string) {
  const [, line, result] = input.trim().split("\n")
  const words = [...line.split(" "), result]
  const letters = [...new Set(words.join(""))]
  if (letters.length > 5) throw new Error("Too many letters for this way")
  const digits = new Map<string, number>()
  const count = (i: number): number => {
    if (i < letters.length) {
      let ways = 0
      for (let digit = 0; digit < 10; digit++) {
        if ([...digits.values()].includes(digit)) continue
        digits.set(letters[i], digit)
        ways += count(i + 1)
        digits.delete(letters[i])
      }
      return ways
    }
    const texts = words.map((word) => [...word].map((letter) => digits.get(letter)).join(""))
    if (texts.some((text) => text.length > 1 && text[0] === "0")) return 0
    const numbers = texts.map(Number)
    return 2 * numbers[numbers.length - 1] === numbers.reduce((sum, number) => sum + number, 0) ? 1 : 0
  }
  return String(count(0))
}
