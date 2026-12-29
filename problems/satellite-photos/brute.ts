function solve(input: string) {
  const [, ...photos] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (photos.length > 60) throw new Error("Too many photos for this way")
  const edges = (one: number, other: number) => [...new Set(photos.flatMap((photo) => [photo[one], photo[other]]))].sort((a, b) => a - b)
  const [across, up] = [edges(0, 2), edges(1, 3)]
  let area = 0
  for (let i = 0; i + 1 < across.length; i++) {
    for (let j = 0; j + 1 < up.length; j++) {
      const seen = photos.some(([x1, y1, x2, y2]) => x1 <= across[i] && across[i] < x2 && y1 <= up[j] && up[j] < y2)
      if (seen) area += (across[i + 1] - across[i]) * (up[j + 1] - up[j])
    }
  }
  return area
}
