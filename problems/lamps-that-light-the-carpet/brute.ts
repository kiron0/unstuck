function solve(input: string) {
  const [[n], [left, low, right, high], ...lamps] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * (right - left + 1) * (high - low + 1) > 20000000) throw new Error("The carpet is too large for this way")
  const lit = ([x, y, radius]: number[]) => {
    for (let px = left; px <= right; px++) {
      for (let py = low; py <= high; py++) if (Math.hypot(px - x, py - y) <= radius + 1e-9) return true
    }
    return false
  }
  return String(lamps.filter(lit).length)
}
