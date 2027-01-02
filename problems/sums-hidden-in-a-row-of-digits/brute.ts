function solve(input: string) {
  const digits = input.trim()
  const n = digits.length
  if (n > 13) throw new Error("Too many cuts for this way")
  let ways = 0
  for (let cuts = 0; cuts < 2 ** (n - 1); cuts++) {
    const parts = [...digits].reduce((text, digit, i) => text + digit + (cuts & (1 << i) ? " " : ""), "").trim().split(" ")
    if (parts.length < 3 || parts.some((part) => part.length > 1 && part[0] === "0")) continue
    const numbers = parts.map(Number)
    if (numbers.every((number, i) => i < 2 || number === numbers[i - 1] + numbers[i - 2])) ways++
  }
  return ways
}
