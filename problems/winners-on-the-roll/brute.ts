function solve(input: string) {
  const [a, b] = input.trim().split(" ").map(Number)
  if ((b - a + 1) * Math.sqrt(b) > 60000000) throw new Error("Too many tickets for this way")
  const wins = (number: number) => {
    if (number < 2) return false
    for (let i = 2; i * i <= number; i++) if (number % i === 0) return false
    return true
  }
  const marks = Array.from({ length: b - a + 1 }, (_, i) => (wins(a + i) ? "w" : " ")).join("")
  return `${marks.replaceAll(" ", "").length} ${Math.max(...marks.split("w").map((part) => part.length))}`
}
