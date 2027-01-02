function solve(input: string) {
  const [size, ...lines] = input.trim().split("\n")
  const [n, q] = size.split(" ").map(Number)
  if (n * q > 4000000) throw new Error("Too many checks for this way")
  const words = lines.slice(0, n)
  return lines
    .slice(n)
    .map((line) => {
      const [start, end] = line.split(" ")
      for (let i = n - 1; i >= 0; i--) if (words[i].startsWith(start) && words[i].endsWith(end)) return i + 1
      return 0
    })
    .join("\n")
}
