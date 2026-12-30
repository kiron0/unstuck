function solve(input: string) {
  const [, ...words] = input.trim().split("\n")
  const letters = [...new Set(words.join(""))].sort()
  if (letters.length > 6) throw new Error("Too many letters for this way")
  const fits = (order: string) => {
    const codes = words.map((word) => [...word].map((letter) => order.indexOf(letter)).join(""))
    return codes.every((code, i) => !i || codes[i - 1] <= code)
  }
  const search = (order: string): string | undefined => {
    if (order.length === letters.length) return fits(order) ? order : undefined
    for (const letter of letters) {
      const found = order.includes(letter) ? undefined : search(order + letter)
      if (found) return found
    }
  }
  return search("") ?? "wrong"
}
