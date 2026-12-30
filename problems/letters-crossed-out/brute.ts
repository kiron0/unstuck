function solve(input: string) {
  const [text, word] = input.trim().split("\n")
  if (text.length > 12) {
    if (text.length * word.length > 1000000) throw new Error("Too many letters for this way")
    const table = Array.from({ length: text.length + 1 }, () => Array<bigint>(word.length + 1).fill(0n))
    for (let i = text.length; i >= 0; i--) {
      table[i][word.length] = 1n
      for (let j = 0; j < word.length && i < text.length; j++) {
        table[i][j] = (table[i + 1][j] + (text[i] === word[j] ? table[i + 1][j + 1] : 0n)) % 1000000007n
      }
    }
    return table[0][0]
  }
  let count = 0
  for (let set = 0; set < 1 << text.length; set++) {
    if ([...text].filter((_, i) => (set >> i) & 1).join("") === word) count++
  }
  return count
}
