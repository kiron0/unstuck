function solve(input: string) {
  const film = input.trim()
  const last = new Map<string, number>()
  for (let i = 0; i < film.length; i++) last.set(film[i], i)

  const reels: number[] = []
  let start = 0
  let end = 0
  for (let i = 0; i < film.length; i++) {
    end = Math.max(end, last.get(film[i])!)
    if (i === end) {
      reels.push(end - start + 1)
      start = i + 1
    }
  }

  return reels.join(" ")
}
