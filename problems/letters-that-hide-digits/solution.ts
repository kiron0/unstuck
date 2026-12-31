function solve(input: string) {
  const [, line, result] = input.trim().split("\n")
  const words = line.split(" ")
  const columns = Math.max(result.length, ...words.map((word) => word.length))
  const leading = new Set<string>()
  for (const word of [...words, result]) {
    if (word.length > 1) leading.add(word[0])
  }

  const digits = new Map<string, number>()
  const used = new Array<boolean>(10).fill(false)

  const choose = (letter: string, digit: number, search: () => number) => {
    if (used[digit] || (digit === 0 && leading.has(letter))) return 0
    digits.set(letter, digit)
    used[digit] = true
    const ways = search()
    digits.delete(letter)
    used[digit] = false
    return ways
  }

  const count = (column: number, row: number, sum: number): number => {
    if (column === columns) return sum === 0 ? 1 : 0

    const word = row < words.length ? words[row] : result
    const letter = word[word.length - 1 - column]
    const known = letter ? digits.get(letter) : 0

    if (row === words.length) {
      const digit = sum % 10
      const search = () => count(column + 1, 0, (sum - digit) / 10)
      if (known === undefined) return choose(letter, digit, search)
      return known === digit ? search() : 0
    }

    if (known !== undefined) return count(column, row + 1, sum + known)
    let ways = 0
    for (let digit = 0; digit < 10; digit++) {
      ways += choose(letter, digit, () => count(column, row + 1, sum + digit))
    }
    return ways
  }

  return String(count(0, 0, 0))
}
