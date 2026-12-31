function mirror(word: string, low: number, high: number) {
  while (low < high && word[low] === word[high]) {
    low++
    high--
  }
  return low >= high
}

function describe(word: string) {
  let low = 0
  let high = word.length - 1
  while (low < high && word[low] === word[high]) {
    low++
    high--
  }

  if (low >= high) return "mirror"
  return mirror(word, low + 1, high) || mirror(word, low, high - 1) ? "almost" : "no"
}

function solve(input: string) {
  const [, ...words] = input.trim().split("\n")

  return words.map(describe).join("\n")
}
