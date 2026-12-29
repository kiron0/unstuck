function solve(input: string) {
  const [digits, result] = input.trim().split("\n")
  if (digits.length > 8) throw new Error("Too many digits for this way")
  const signs = ["", "+", "-", "*"]
  let ways = 0
  for (let choice = 0; choice < 4 ** (digits.length - 1); choice++) {
    const row = [...digits].map((digit, i) => (i ? signs[Math.floor(choice / 4 ** (i - 1)) % 4] : "") + digit).join("")
    if (/(^|[-+*])0\d/.test(row)) continue
    const parts = row.replaceAll("-", "+-").split("+")
    const total = parts.reduce((sum, part) => sum + part.split("*").reduce((product, number) => product * Number(number), 1), 0)
    if (total === Number(result)) ways++
  }
  return ways
}
