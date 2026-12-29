function solve(input: string) {
  const [scarf, , ...words] = input.trim().split("\n")
  if (scarf.length * words.length > 3000000) throw new Error("Too many words for this way")
  return words
    .map((word) => {
      let count = 0
      for (let place = scarf.indexOf(word); place >= 0; place = scarf.indexOf(word, place + 1)) count++
      return count
    })
    .join("\n")
}
