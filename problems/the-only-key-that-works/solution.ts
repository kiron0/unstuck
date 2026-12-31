function solve(input: string) {
  const [digit, k] = input.trim().split(" ").map(Number)

  let rest = 0
  for (let presses = 1; presses <= k; presses++) {
    rest = (rest * 10 + digit) % k
    if (rest === 0) return String(presses)
  }

  return "-1"
}
