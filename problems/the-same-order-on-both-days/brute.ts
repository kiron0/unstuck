function solve(input: string) {
  const [[n], saturday, sunday] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 200) throw new Error("Too many runners for this way")
  const row = saturday.map((runner) => sunday.indexOf(runner))
  let groups = 0
  for (let a = 0; a < n; a++) {
    for (let b = a + 1; b < n; b++) {
      for (let c = b + 1; c < n; c++) if (row[a] < row[b] && row[b] < row[c]) groups++
    }
  }
  return String(groups)
}
