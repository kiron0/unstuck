function solve(input: string) {
  const [[n], ...corners] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 200) throw new Error("Too many corners for this way")
  const xs = corners.map(([x]) => x)
  const ys = corners.map(([, y]) => y)
  const [left, right, low, high] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  if ((right - left + 1) * (high - low + 1) * n > 5000000) throw new Error("Too many trees for this way")
  let inside = 0
  let border = 0
  for (let x = left; x <= right; x++) {
    for (let y = low; y <= high; y++) {
      let odd = false
      let on = false
      for (let i = 0; i < n; i++) {
        const [[ax, ay], [bx, by]] = [corners[i], corners[(i + 1) % n]]
        const turn = (bx - ax) * (y - ay) - (by - ay) * (x - ax)
        const near = x >= Math.min(ax, bx) && x <= Math.max(ax, bx) && y >= Math.min(ay, by) && y <= Math.max(ay, by)
        if (turn === 0 && near) on = true
        if (ay <= y !== by <= y && turn > 0 === by > ay) odd = !odd
      }
      if (on) border++
      else if (odd) inside++
    }
  }
  return `${inside} ${border}`
}
