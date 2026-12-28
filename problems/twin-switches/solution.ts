function solve(input: string) {
  const [n, k, ...panels] = input.trim().split(/\s+/).map(Number)
  const BITS = 20

  const branch = new Int32Array(2 * (n * BITS + 2))
  const count = new Int32Array(n * BITS + 2)
  let used = 1

  const change = (panel: number, by: number) => {
    let at = 1
    for (let bit = BITS - 1; bit >= 0; bit--) {
      const step = 2 * at + ((panel >> bit) & 1)
      if (!branch[step]) branch[step] = ++used
      at = branch[step]
      count[at] += by
    }
  }
  const brightest = (panel: number) => {
    let at = 1
    let light = 0
    for (let bit = BITS - 1; bit >= 0; bit--) {
      const same = (panel >> bit) & 1
      const flip = branch[2 * at + 1 - same]
      if (count[flip] > 0) {
        light += 1 << bit
        at = flip
      } else {
        at = branch[2 * at + same]
      }
    }
    return light
  }

  let best = 0
  change(panels[0], 1)
  for (let i = 1; i < n; i++) {
    if (i > k) change(panels[i - k - 1], -1)
    best = Math.max(best, brightest(panels[i]))
    change(panels[i], 1)
  }

  return best
}
