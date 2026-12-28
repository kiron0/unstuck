function solve(input: string) {
  const scans = input.trim().split("\n")[1].split(" ").map(Number)
  return scans
    .filter((badge) => scans.indexOf(badge) === scans.lastIndexOf(badge))
    .sort((one, other) => one - other)
    .join(" ")
}
