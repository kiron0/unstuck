function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [n, q] = first.split(" ").map(Number)
  if (n * q > 1000000) throw new Error("Too many pairs for this way")
  const words = lines.slice(0, n)
  return lines
    .slice(n)
    .map((pattern) => {
      const rule = new RegExp(`^${pattern.replaceAll("?", ".")}$`)
      return words.filter((word) => rule.test(word)).length
    })
    .join("\n")
}
