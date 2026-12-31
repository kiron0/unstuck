function solve(input: string) {
  const [[n, k], songs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many plays for this way")
  return songs.filter((song, i) => songs.slice(Math.max(0, i - k), i).includes(song)).length
}
