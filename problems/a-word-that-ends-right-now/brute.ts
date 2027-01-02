function solve(input: string) {
  const lines = input.trim().split("\n")
  const words = lines.slice(1, -1)
  const text = lines[lines.length - 1]
  if (words.length * text.length > 2000000) throw new Error("Too many comparisons for this way")
  return Array.from(text, (_, end) => {
    const heard = text.slice(Math.max(0, end - 199), end + 1)
    return Math.max(0, ...words.filter((word) => heard.endsWith(word)).map((word) => word.length))
  }).join(" ")
}
