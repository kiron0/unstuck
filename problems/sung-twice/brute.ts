function solve(input: string) {
  const song = input.trim()
  for (let length = song.length - 1; length > 0; length--) {
    for (let i = 0; i + length <= song.length; i++) {
      if (song.indexOf(song.slice(i, i + length), i + 1) >= 0) return `${length} ${i + 1}`
    }
  }
  return "0 0"
}
