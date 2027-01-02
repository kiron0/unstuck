function solve(input: string) {
  const [[n], next, blue] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const isBlue = new Array<boolean>(n + 1).fill(false)
  for (const wagon of blue) isBlue[wagon] = true

  let groups = 0
  for (const wagon of blue) {
    const behind = next[wagon - 1]
    if (!isBlue[behind]) groups++
  }
  return groups
}
