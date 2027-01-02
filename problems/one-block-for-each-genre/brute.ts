function solve(input: string) {
  const songs = input.trim().split("\n")[1].split(" ").map(Number)
  if (songs.length > 15) throw new Error("Too many choices for this way")
  let ways = 0
  for (let choice = 1; choice < 2 ** songs.length; choice++) {
    const chosen = songs.filter((_, i) => (choice >> i) & 1)
    const blocks = chosen.filter((genre, i) => i === 0 || genre !== chosen[i - 1])
    if (new Set(blocks).size === blocks.length) ways++
  }
  return ways
}
