function solve(input: string) {
  const [text, word] = input.trim().split("\n")

  const ways = Array<number>(word.length + 1).fill(0)
  ways[0] = 1
  for (const letter of text) {
    for (let i = word.length - 1; i >= 0; i--) {
      if (word[i] === letter) ways[i + 1] = (ways[i + 1] + ways[i]) % 1000000007
    }
  }

  return ways[word.length]
}
