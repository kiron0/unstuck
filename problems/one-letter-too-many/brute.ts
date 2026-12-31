function solve(input: string) {
  const [, ...words] = input.trim().split("\n")
  if (words.some((word) => word.length > 1500)) throw new Error("Too many letters for this way")
  const mirror = (word: string) => word === [...word].reverse().join("")
  return words.map((word) => {
    if (mirror(word)) return "mirror"
    return [...word].some((_, i) => mirror(word.slice(0, i) + word.slice(i + 1))) ? "almost" : "no"
  }).join("\n")
}
