function solve(input: string) {
  const [[n], ...nails] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const groups = new Map<number, number[][]>()
  let count = 0
  let smallest = Infinity

  for (let i = 0; i < n; i++) {
    const [x, y] = nails[i]
    for (let j = 0; j < i; j++) {
      const [a, b] = nails[j]
      const name = ((x + a) * 4001 + y + b) * 8000001 + (x - a) ** 2 + (y - b) ** 2
      const diagonal = [x - a, y - b]
      const group = groups.get(name)
      if (!group) {
        groups.set(name, [diagonal])
        continue
      }
      for (const [dx, dy] of group) smallest = Math.min(smallest, Math.abs(dx * diagonal[1] - dy * diagonal[0]) / 2)
      count += group.length
      group.push(diagonal)
    }
  }

  return count ? `${count} ${smallest}` : "0 0"
}
