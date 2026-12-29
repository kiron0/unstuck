function solve(input: string) {
  const song = input.trim()
  if (song.length > 1500) throw new Error("Too many letters for this way")
  let [best, places] = [0, 0]
  for (let length = song.length - 1; length > 0; length--) {
    const jingle = song.slice(0, length)
    if (!song.endsWith(jingle)) continue
    let count = 0
    for (let i = song.indexOf(jingle); i >= 0; i = song.indexOf(jingle, i + 1)) count++
    if (length * count > best * places) [best, places] = [length, count]
  }
  return best ? `${best} ${places}` : 0
}
