function solve(input: string) {
  const [, ...words] = input.trim().split("\n")
  if (words.length > 2000) throw new Error("Too many pairs for this way")
  let pairs = 0
  words.forEach((word, j) => {
    for (let i = 0; i < j; i++) {
      if (word.startsWith(words[i]) && word.endsWith(words[i])) pairs++
    }
  })
  return pairs
}
