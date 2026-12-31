function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [n, q] = first.split(" ").map(Number)
  if (n * q > 5000000) throw new Error("Too many questions for this way")
  const changes = lines.slice(0, n).map((line) => line.split(" "))
  return lines.slice(n).map((line) => {
    const [item, day] = line.split(" ")
    let answer = "unknown"
    for (const [name, price, start] of changes) if (name === item && Number(start) <= Number(day)) answer = price
    return answer
  }).join("\n")
}
