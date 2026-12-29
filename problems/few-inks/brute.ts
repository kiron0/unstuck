function solve(input: string) {
  const [[n, k], houses] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let photos = 0
  for (let from = 0; from < n; from++) for (let to = from + 1; to <= n; to++) if (new Set(houses.slice(from, to)).size <= k) photos++
  return photos
}
