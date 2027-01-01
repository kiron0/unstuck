function solve(input: string) {
  let rest = Number(input.trim())
  if (rest === 0) return "0"

  const digits: number[] = []
  while (rest !== 0) {
    const digit = Math.abs(rest % 2)
    digits.push(digit)
    rest = (rest - digit) / -2
  }

  return digits.reverse().join("")
}
