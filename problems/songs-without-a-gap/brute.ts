function solve(input: string) {
  const [[n, m, d], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14) throw new Error("Too many musicians for this way")
  const there = lines.slice(0, n)
  return lines[n].slice(0, d).map((musician) => {
    there[musician - 1] = [0, 0]
    const used = new Array<boolean>(m + 1).fill(false)
    const longest = (song: number): number => {
      let best = song - 1
      for (const [known, village] of there) {
        if (known !== song || used[village]) continue
        used[village] = true
        best = Math.max(best, longest(song + 1))
        used[village] = false
      }
      return best
    }
    return longest(1)
  }).join(" ")
}
