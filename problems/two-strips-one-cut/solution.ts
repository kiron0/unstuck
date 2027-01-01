function solve(input: string) {
  const [length, a, b] = input.trim().split("\n")
  const n = Number(length)

  function core(strip: string) {
    let start = Math.floor(n / 2)
    while (start > 0 && strip[start - 1] === strip[n - start]) start--
    return start
  }

  function mirrors(front: string, back: string) {
    let same = 0
    while (same < n && front[same] === back[n - 1 - same]) same++
    const fromLeft = Math.min(same, Math.floor(n / 2)) - Math.max(1, core(back)) + 1
    const fromRight = Math.min(same, Math.ceil(n / 2) - 1) - Math.max(1, core(front)) + 1
    return Math.max(0, fromLeft) + Math.max(0, fromRight)
  }

  return mirrors(a, b) + mirrors(b, a)
}
