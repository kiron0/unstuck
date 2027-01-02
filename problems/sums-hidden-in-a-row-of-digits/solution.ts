function solve(input: string) {
  const digits = input.trim()
  const n = digits.length
  const allowed = (from: number, to: number) => digits[from] !== "0" || to - from === 1

  function fits(first: number, second: number) {
    let a = BigInt(digits.slice(0, first))
    let b = BigInt(digits.slice(first, second))
    let place = second
    while (place < n) {
      const sum = a + b
      if (!digits.startsWith(String(sum), place)) return false
      place += String(sum).length
      a = b
      b = sum
    }
    return true
  }

  let ways = 0
  for (let first = 1; first < n; first++) {
    for (let second = first + 1; second < n; second++) {
      if (allowed(0, first) && allowed(first, second) && fits(first, second)) ways++
    }
  }
  return ways
}
