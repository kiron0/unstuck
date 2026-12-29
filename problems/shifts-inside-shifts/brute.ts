function solve(input: string) {
  const [[n], ...shifts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many shifts for this way")
  return shifts.map(([start, end], i) => shifts.filter(([from, to], j) => i !== j && start <= from && to <= end).length).join(" ")
}
