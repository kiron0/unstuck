function solve(input: string) {
  const [[t], ...games] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  return games.map(([one, other]) => "first").join("\n")
}
