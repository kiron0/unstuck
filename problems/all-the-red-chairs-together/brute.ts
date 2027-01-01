function solve(input: string) {
  const [[n], chairs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 9) throw new Error("Too many pictures for this way")
  const red = chairs.reduce((sum, chair) => sum + chair, 0)

  function together(picture: string) {
    return red === 0 || `${picture}${picture}`.includes("1".repeat(red))
  }

  let wave = [chairs.join("")]
  const seen = new Set(wave)
  for (let swaps = 0; ; swaps++) {
    if (wave.some(together)) return swaps
    const next: string[] = []
    for (const picture of wave) {
      for (let a = 0; a < n; a++) {
        for (let b = a + 1; b < n; b++) {
          const row = [...picture]
          row[a] = picture[b]
          row[b] = picture[a]
          const changed = row.join("")
          if (seen.has(changed)) continue
          seen.add(changed)
          next.push(changed)
        }
      }
    }
    wave = next
  }
}
