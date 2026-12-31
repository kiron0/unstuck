function solve(input: string) {
  const [[n], needs, coats] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  needs.sort((a, b) => a - b)
  coats.sort((a, b) => a - b)

  let dressed = 0
  for (const coat of coats) {
    if (dressed < n && coat >= needs[dressed]) dressed++
  }

  return String(dressed)
}
