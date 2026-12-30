function solve(input: string) {
  const song = input.trim()
  const turned = [...song].reverse().join("")
  const both = `${song}|${turned}`

  const starts = [0]
  for (let i = 1; i < both.length; i++) {
    let length = starts[i - 1]
    while (length && both[length] !== both[i]) length = starts[length - 1]
    starts.push(both[length] === both[i] ? length + 1 : 0)
  }

  const good = starts[both.length - 1]
  return turned.slice(0, Math.max(0, song.length - good)) + song
}
