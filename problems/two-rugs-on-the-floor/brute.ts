function solve(input: string) {
  const [, ...rooms] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (rooms.length > 1000 || rooms.some((room) => room.some((side) => Math.abs(side) > 40))) {
    throw new Error("The rooms are too large for this way")
  }
  return rooms
    .map((room) => {
      const marks = new Set<string>()
      for (const [x1, y1, x2, y2] of [room.slice(0, 4), room.slice(4)]) {
        for (let x = x1; x < x2; x++) for (let y = y1; y < y2; y++) marks.add(`${x} ${y}`)
      }
      return marks.size
    })
    .join("\n")
}
