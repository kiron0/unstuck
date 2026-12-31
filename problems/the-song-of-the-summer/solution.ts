function solve(input: string) {
  const [, log] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const notes = new Map<number, { plays: number; first: number }>()
  let best = 0
  let shortest = 0
  log.forEach((song, i) => {
    const note = notes.get(song) ?? { plays: 0, first: i }
    note.plays++
    notes.set(song, note)

    const { plays, first } = note
    const length = i - first + 1
    if (plays > best || (plays === best && length < shortest)) {
      best = plays
      shortest = length
    }
  })

  return String(shortest)
}
