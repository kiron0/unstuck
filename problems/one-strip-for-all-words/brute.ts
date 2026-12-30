function solve(input: string) {
  const [, ...words] = input.trim().split("\n")
  if (words.length > 6) throw new Error("Too many words for this way")
  let best = Infinity
  const print = (strip: string, rest: string[]) => {
    const open = rest.filter((word) => !strip.includes(word))
    if (!open.length) best = Math.min(best, strip.length)
    open.forEach((word) => {
      let shared = Math.min(strip.length, word.length)
      while (!strip.endsWith(word.slice(0, shared))) shared--
      print(strip + word.slice(shared), open.filter((other) => other !== word))
    })
  }
  print("", words)
  return best
}
