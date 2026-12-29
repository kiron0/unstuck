function solve(input: string) {
  const [[n], ...notes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many notes for this way")
  const trail = (start: number): number[] => {
    const found: number[] = []
    for (let note = start; note; note = notes[note - 1][0]) found.push(note, ...trail(notes[note - 1][1]))
    return found
  }
  return trail(1).join(" ")
}
