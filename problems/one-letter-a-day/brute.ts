function solve(input: string) {
  const [first, , ...words] = input.trim().split("\n")
  const [start, goal] = first.split(" ")
  if (words.length > 1500) throw new Error("Too many words for this way")
  const near = (one: string, other: string) => [...one].filter((letter, i) => letter !== other[i]).length === 1
  let wave = [start]
  const seen = new Set(wave)
  for (let day = 0; wave.length; day++) {
    if (seen.has(goal)) return day
    wave = words.filter((word) => !seen.has(word) && wave.some((before) => near(before, word)))
    for (const word of wave) seen.add(word)
  }
  return -1
}
