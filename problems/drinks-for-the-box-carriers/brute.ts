function solve(input: string) {
  const [[n, m, drinks, extra], boxes, helpers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 7 || m > 7) throw new Error("Too many plans for this way")

  function most(helper: number, taken: number, left: number): number {
    if (helper === m) return 0
    let best = most(helper + 1, taken, left)
    boxes.forEach((weight, box) => {
      if ((taken >> box) & 1) return
      if (helpers[helper] >= weight) best = Math.max(best, 1 + most(helper + 1, taken | (1 << box), left))
      else if (left > 0 && helpers[helper] + extra >= weight) {
        best = Math.max(best, 1 + most(helper + 1, taken | (1 << box), left - 1))
      }
    })
    return best
  }

  return most(0, 0, drinks)
}
