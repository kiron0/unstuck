function solve(input: string) {
  const [[n], diary] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const cables = new Int32Array(n + 1).fill(1)
  for (const other of diary) cables[other]++

  let pointer = 1
  while (cables[pointer] !== 1) pointer++

  const lines: string[] = []
  let next = pointer
  for (const other of diary) {
    lines.push(`${next} ${other}`)
    cables[next]--
    cables[other]--
    if (cables[other] === 1 && other < pointer) next = other
    else {
      while (cables[pointer] !== 1) pointer++
      next = pointer
    }
  }
  lines.push(`${next} ${n}`)

  return lines.join("\n")
}
