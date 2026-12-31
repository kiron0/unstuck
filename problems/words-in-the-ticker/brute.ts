function solve(input: string) {
  const [line, count, ...words] = input.trim().split("\n")
  if (line.length * Number(count) > 1000000) throw new Error("Too many words for this way")
  return words.map((word) => {
    let formed = 0
    for (let i = 0; i < line.length; i++) {
      if (line[i] === word[formed]) formed++
      if (formed === word.length) return i + 1
    }
    return 0
  }).join("\n")
}
