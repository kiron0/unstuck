const known = new Map<string, boolean>()

function wins(plates: number[]): boolean {
  const key = [...plates].sort().join(" ")
  const old = known.get(key)
  if (old !== undefined) return old
  let result = false
  plates.forEach((biscuits, i) => {
    for (let left = 0; left < biscuits && !result; left++) {
      result = !wins(plates.map((other, k) => (k === i ? left : other)))
    }
  })
  known.set(key, result)
  return result
}

function solve(input: string) {
  const [[n], plates] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 5 || plates.some((biscuits) => biscuits > 12)) throw new Error("The game is too large for this way")
  for (let i = 0; i < n; i++) {
    for (let left = plates[i] - 1; left >= 0; left--) {
      if (!wins(plates.map((other, k) => (k === i ? left : other)))) return `${i + 1} ${plates[i] - left}`
    }
  }
  return "-1"
}
