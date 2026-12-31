function solve(input: string) {
  const [[, k], songs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const last = new Map<number, number>()
  let broken = 0

  songs.forEach((song, place) => {
    const before = last.get(song)
    if (before !== undefined && place - before <= k) broken++
    last.set(song, place)
  })

  return broken
}
