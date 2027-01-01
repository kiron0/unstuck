function solve(input: string) {
  let [[n], row] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("The pyramid is too large for this way")
  while (row.length > 1) row = row.slice(1).map((block, i) => block ^ row[i])
  return String(row[0])
}
