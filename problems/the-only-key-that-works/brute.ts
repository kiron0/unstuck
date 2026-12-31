function solve(input: string) {
  const [digit, k] = input.trim().split(" ")
  if (Number(k) > 1500) throw new Error("The number gets too long for this way")
  for (let presses = 1; presses <= 2 * Number(k); presses++) {
    if (BigInt(digit.repeat(presses)) % BigInt(k) === 0n) return String(presses)
  }
  return "-1"
}
