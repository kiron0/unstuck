function solve(input: string) {
  const [[n, mark, first], heights, after] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 300) throw new Error("The line is too long for this way")
  const line: number[] = []
  for (let child = first; child; child = after[child - 1]) line.push(child)
  let changed = true
  while (changed) {
    changed = false
    for (let i = 0; i + 1 < n; i++) {
      if (heights[line[i] - 1] < mark || heights[line[i + 1] - 1] >= mark) continue
      ;[line[i], line[i + 1]] = [line[i + 1], line[i]]
      changed = true
    }
  }
  const answer = heights.map((_, i) => line[line.indexOf(i + 1) + 1] ?? 0)
  return `${line[0]}\n${answer.join(" ")}`
}
