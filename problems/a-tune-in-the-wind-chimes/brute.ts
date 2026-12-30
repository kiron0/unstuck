function solve(input: string) {
  const [notes, tune] = input.trim().split("\n")
  if (notes.length > 3000) throw new Error("The recording is too long for this way")
  let best = [Infinity, 0, 0]
  for (let start = 0; start < notes.length; start++) {
    let heard = 0
    for (let end = start; end < notes.length; end++) {
      if (notes[end] === tune[heard]) heard++
      if (heard < tune.length) continue
      if (end - start < best[0]) best = [end - start, start + 1, end + 1]
      break
    }
  }
  return best[1] ? `${best[1]} ${best[2]}` : "none"
}
