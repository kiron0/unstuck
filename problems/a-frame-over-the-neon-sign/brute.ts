function solve(input: string) {
  const [first, text, ...lines] = input.trim().split("\n")
  const [n, q] = first.split(" ").map(Number)
  if (n * n * q > 20000000) throw new Error("Too many parts for this way")
  const mirror = (part: string) => part === [...part].reverse().join("")
  return lines.map((line) => {
    const [a, b] = line.split(" ").map(Number)
    let count = 0
    for (let start = a - 1; start < b; start++) for (let end = start + 1; end <= b; end++) if (mirror(text.slice(start, end))) count++
    return count
  }).join("\n")
}
