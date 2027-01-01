function solve(input: string) {
  const [[n, road, start], ...cafes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many cafés for this way")
  const far = [start, ...new Array<number>(n).fill(-1)]
  for (const [place, gift] of cafes) {
    for (let stops = n; stops > 0; stops--) {
      if (far[stops - 1] >= place) far[stops] = Math.max(far[stops], far[stops - 1] + gift)
    }
  }
  return String(far.findIndex((reach) => reach >= road))
}
