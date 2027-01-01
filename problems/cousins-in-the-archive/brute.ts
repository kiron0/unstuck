function solve(input: string) {
  const [[n, q], parents, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 2000000) throw new Error("Too many people for this way")
  return questions
    .map(([v, p]) => {
      const row = parents.map((_, i) => i + 1)
      for (let step = 0; step < p && row[v - 1] > 0; step++) {
        row.forEach((person, i) => (row[i] = person > 0 ? parents[person - 1] : 0))
      }
      return row[v - 1] === 0 ? 0 : row.filter((person) => person === row[v - 1]).length - 1
    })
    .join(" ")
}
