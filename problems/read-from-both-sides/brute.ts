function solve(input: string) {
  const [, ...words] = input.trim().split("\n")
  if (words.length > 1000) throw new Error("Too many words for this way")
  let pairs = 0
  for (const left of words) {
    for (const right of words) {
      const sign = left + right
      let good = left !== right
      for (let i = 0; good && 2 * i < sign.length; i++) good = sign[i] === sign[sign.length - 1 - i]
      if (good) pairs++
    }
  }
  return pairs
}
