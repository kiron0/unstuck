function solve(input: string) {
  const [[n], temperatures, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const colder = (one: number, other: number) => (temperatures[other] < temperatures[one] ? other : one)
  const table = [temperatures.map((_, night) => night)]

  for (let length = 1; length * 2 <= n; length *= 2) {
    const last = table[table.length - 1]
    const next = []
    for (let i = 0; i + length * 2 <= n; i++) next.push(colder(last[i], last[i + length]))
    table.push(next)
  }

  return questions
    .map(([first, last]) => {
      const [from, to] = [first - 1, last - 1]
      const level = 31 - Math.clz32(to - from + 1)
      const row = table[level]
      const night = colder(row[from], row[to - 2 ** level + 1])
      return `${night + 1} ${temperatures[night]}`
    })
    .join("\n")
}
