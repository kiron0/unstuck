function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [n] = first.split(" ").map(Number)
  const changes = lines.slice(0, n).map((line) => line.split(" "))
  const questions = lines.slice(n).map((line) => line.split(" "))

  return questions
    .map(([item, day]) => {
      const change = changes.find(([name, , start]) => name === item && Number(start) <= Number(day))
      return change ? change[1] : "unknown"
    })
    .join("\n")
}
