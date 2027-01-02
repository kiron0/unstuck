function solve(input: string) {
  const [[q], ...rolls] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  return rolls.map(([low, high]) => 0).join("\n")
}
