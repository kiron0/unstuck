function solve(input: string) {
  const [[n], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 7) throw new Error("Too many huts for this way")
  for (let code = 0; code < 4 ** n; code++) {
    const colours = [...code.toString(4).padStart(n, "0")].map((digit) => Number(digit) + 1)
    if (paths.every(([a, b]) => colours[a - 1] !== colours[b - 1])) return colours.join(" ")
  }
  return ""
}
