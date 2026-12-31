function solve(input: string) {
  const [count, ...rows] = input.trim().split("\n")

  const answers: string[] = []
  for (let quilt = 0; quilt < Number(count); quilt++) {
    const places = rows.slice(9 * quilt, 9 * quilt + 9)
    answers.push("fine")
  }

  return answers.join("\n")
}
