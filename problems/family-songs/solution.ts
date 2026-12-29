function solve(input: string) {
  const [n, ...data] = input.trim().split(/\s+/).map(Number)

  const songs = data.slice(0, n).map((song) => new Set([song]))
  const different = Array<number>(n).fill(0)
  for (let person = n - 1; person >= 0; person--) {
    different[person] = songs[person].size
    if (person === 0) break
    const parent = data[n + person - 1] - 1
    let [large, small] = [songs[parent], songs[person]]
    if (small.size > large.size) [large, small] = [small, large]
    for (const song of small) large.add(song)
    songs[parent] = large
  }

  return different.join(" ")
}
