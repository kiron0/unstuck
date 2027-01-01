function solve(input: string) {
  const [[n, m], ...sizes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const wide = (a: number[], b: number[]) => b[0] - a[0]
  const pictures = sizes.slice(0, n).sort(wide)
  const frames = sizes.slice(n).sort(wide)
  const heights = frames.map(([, height]) => height).sort((a, b) => a - b)

  function smaller(height: number) {
    let low = 0
    let high = m
    while (low < high) {
      const middle = (low + high) >> 1
      if (heights[middle] < height) low = middle + 1
      else high = middle
    }
    return low
  }

  const tree = new Int32Array(m + 1)
  const change = (place: number, by: number) => {
    for (let i = place; i <= m; i += i & -i) tree[i] += by
  }
  const count = (place: number) => {
    let sum = 0
    for (let i = place; i > 0; i -= i & -i) sum += tree[i]
    return sum
  }
  const nth = (rank: number) => {
    let place = 0
    let rest = rank
    for (let step = 2 ** Math.floor(Math.log2(m)); step >= 1; step /= 2) {
      if (place + step > m || tree[place + step] >= rest) continue
      place += step
      rest -= tree[place]
    }
    return place + 1
  }

  let open = 0
  let at = 0
  let framed = 0
  for (const [width, height] of pictures) {
    while (at < m && frames[at][0] >= width) {
      change(smaller(frames[at][1]) + 1, 1)
      at++
      open++
    }
    const lower = count(smaller(height))
    if (lower === open) continue
    const found = nth(lower + 1)
    change(found, -1)
    open--
    framed++
  }

  return String(framed)
}
