function solve(input: string) {
  const [[n], doors, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const before = new Int32Array(n + 1)
  doors.forEach((door, i) => (before[i + 1] = before[i] ^ door))

  return questions.map(([a, b]) => before[b] ^ before[a - 1]).join("\n")
}
