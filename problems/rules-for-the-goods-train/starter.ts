function solve(input: string) {
  const [rule, , ...trains] = input.trim().split("\n")

  return trains.map((train) => "no").join("\n")
}
