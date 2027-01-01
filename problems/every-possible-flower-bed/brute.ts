function solve(input: string) {
  const [first, ...rows] = input.trim().split("\n")
  const [h, w] = first.split(" ").map(Number)
  if (h * w > 100) throw new Error("Too many beds for this way")
  let beds = 0
  for (let top = 0; top < h; top++) {
    for (let bottom = top; bottom < h; bottom++) {
      for (let left = 0; left < w; left++) {
        for (let right = left; right < w; right++) {
          const fields = rows.slice(top, bottom + 1).map((row) => row.slice(left, right + 1)).join("")
          if (!fields.includes("#")) beds++
        }
      }
    }
  }
  return beds
}
