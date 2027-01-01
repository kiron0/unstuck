function solve(input: string) {
  const [[n, q], doors, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 5000000) throw new Error("Too many doors for this way")
  return questions.map(([a, b]) => doors.slice(a - 1, b).reduce((key, door) => key ^ door, 0)).join("\n")
}
