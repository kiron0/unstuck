function solve(input: string) {
  const [[n], start] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 5) throw new Error("Too many orders for this way")
  const name = (gloves: number[]) => {
    const boxes: string[] = []
    for (let i = 0; i < gloves.length; i += 2) boxes.push([gloves[i], gloves[i + 1]].sort().join("-"))
    return boxes.join(" ")
  }
  const seen = new Set([name(start)])
  let wave = [start]
  for (let swaps = 0; ; swaps++) {
    if (wave.some((gloves) => gloves.every((kind, i) => kind === gloves[i ^ 1]))) return swaps
    const next: number[][] = []
    for (const gloves of wave) {
      for (let i = 0; i < gloves.length; i++) {
        for (let j = i + 1; j < gloves.length; j++) {
          const other = [...gloves]
          other[i] = gloves[j]
          other[j] = gloves[i]
          if (seen.has(name(other))) continue
          seen.add(name(other))
          next.push(other)
        }
      }
    }
    wave = next
  }
}
