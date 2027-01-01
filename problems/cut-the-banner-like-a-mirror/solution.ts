const mod = 67108859
const base = 911

function solve(input: string) {
  const [size, text] = input.trim().split("\n")

  let start = 0
  let end = Number(size) - 1
  let pieces = 0
  let left = 0
  let right = 0
  let power = 1
  for (let i = start, j = end; i < j; i++, j--) {
    left = (left * base + text.charCodeAt(i)) % mod
    right = (text.charCodeAt(j) * power + right) % mod
    power = (power * base) % mod
    if (left !== right || text.slice(start, i + 1) !== text.slice(j, end + 1)) continue

    pieces += 2
    start = i + 1
    end = j - 1
    left = 0
    right = 0
    power = 1
  }

  if (start <= end) pieces++
  return String(pieces)
}
