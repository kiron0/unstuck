function solve(input: string) {
  const song = input.trim()
  if (song.length > 3000) throw new Error("Too many notes for this way")
  const backwards = (text: string) => text.split("").reverse().join("")
  for (let extra = 0; ; extra++) {
    const longer = backwards(song.slice(song.length - extra)) + song
    if (extra ? longer === backwards(longer) : song === backwards(song)) return extra ? longer : song
  }
}
