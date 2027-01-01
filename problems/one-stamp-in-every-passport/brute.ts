function solve(input: string) {
  const [[n], passports] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 12) throw new Error("Too many groups for this way")
  let largest = 0
  for (let set = 1; set < 2 ** n; set++) {
    const group = passports.filter((_, i) => (set >> i) & 1)
    const shared = group.reduce((left, stamps) => left & stamps)
    if (shared > 0) largest = Math.max(largest, group.length)
  }
  return largest
}
