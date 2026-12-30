function solve(input: string) {
  const film = input.trim()
  if (film.length > 3000) throw new Error("Too many scenes for this way")
  if (film.length <= 11) {
    let best: string[] = []
    for (let cuts = 0; cuts < 1 << (film.length - 1); cuts++) {
      const reels = [""]
      for (let i = 0; i < film.length; i++) {
        reels[reels.length - 1] += film[i]
        if ((cuts >> i) & 1) reels.push("")
      }
      const actors = reels.map((reel) => new Set(reel).size).reduce((sum, size) => sum + size, 0)
      if (actors === new Set(film).size && reels.length > best.length) best = reels
    }
    return best.map((reel) => reel.length).join(" ")
  }
  const reels: number[] = []
  let reel = ""
  for (let i = 0; i < film.length; i++) {
    reel += film[i]
    const rest = film.slice(i + 1)
    if ([...new Set(reel)].some((actor) => rest.includes(actor))) continue
    reels.push(reel.length)
    reel = ""
  }
  return reels.join(" ")
}
