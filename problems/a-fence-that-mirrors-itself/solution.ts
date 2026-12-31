function solve(input: string) {
  const [[n], colours] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const need = new Int32Array(n)

  for (let left = n - 1; left >= 0; left--) {
    let inner = 0
    for (let right = left + 1; right < n; right++) {
      const old = need[right]
      need[right] = colours[left] === colours[right] ? inner : 1 + Math.min(old, need[right - 1])
      inner = old
    }
  }

  return need[n - 1]
}
