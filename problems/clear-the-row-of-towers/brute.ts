function solve(input: string) {
  const [[n], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (heights.slice(0, 20).reduce((product, height) => product * (height + 1), 1) > 5000) {
    throw new Error("Too many rows for this way")
  }
  let wave = [heights]
  const seen = new Set([heights.join(" ")])
  for (let moves = 0; ; moves++) {
    if (wave.some((row) => row.every((height) => height === 0))) return moves
    const next: number[][] = []
    const add = (row: number[]) => {
      if (seen.has(row.join(" "))) return
      seen.add(row.join(" "))
      next.push(row)
    }
    for (const row of wave) {
      for (let first = 0; first < n; first++) {
        add(row.map((height, i) => (i === first ? 0 : height)))
        for (let last = first; last < n && row[last] > 0; last++) {
          add(row.map((height, i) => (i >= first && i <= last ? height - 1 : height)))
        }
      }
    }
    wave = next
  }
}
