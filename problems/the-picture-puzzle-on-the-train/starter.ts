function solve(input: string) {
  const [, ...trays] = input.trim().split("\n")

  return trays.map((tray) => 0).join("\n")
}
