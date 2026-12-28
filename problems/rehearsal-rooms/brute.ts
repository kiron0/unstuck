function solve(input: string) {
  const [, ...bands] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const order = bands.map((_, i) => i).sort((one, other) => bands[one][0] - bands[other][0] || one - other)
  const room = Array<number>(bands.length).fill(0)
  for (const band of order) {
    const used = new Set<number>()
    bands.forEach(([from, to], i) => {
      if (room[i] && from <= bands[band][0] && bands[band][0] <= to) used.add(room[i])
    })
    let number = 1
    while (used.has(number)) number++
    room[band] = number
  }
  return room.join(" ")
}
