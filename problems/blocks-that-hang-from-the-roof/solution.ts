function solve(input: string) {
  const lines = input.trim().split("\n")
  const [h, w] = lines[0].split(" ").map(Number)
  const solid = lines.slice(1, h + 1).flatMap((line) => [...line].map((square) => square === "#"))
  const hits = lines.slice(h + 1).map((line) => {
    const [row, column] = line.split(" ").map(Number)
    const place = (row - 1) * w + column - 1
    const real = solid[place]
    solid[place] = false
    return { place, real }
  })

  const roof = h * w
  const leader = Int32Array.from({ length: roof + 1 }, (_, i) => i)
  const size = new Int32Array(roof + 1).fill(1)

  function find(place: number) {
    while (leader[place] !== place) {
      leader[place] = leader[leader[place]]
      place = leader[place]
    }
    return place
  }

  function join(a: number, b: number) {
    let large = find(a)
    let little = find(b)
    if (large === little) return
    if (size[large] < size[little]) [large, little] = [little, large]
    leader[little] = large
    size[large] += size[little]
  }

  function hang(place: number) {
    const column = place % w
    if (place < w) join(place, roof)
    else if (solid[place - w]) join(place, place - w)
    if (place + w < roof && solid[place + w]) join(place, place + w)
    if (column > 0 && solid[place - 1]) join(place, place - 1)
    if (column < w - 1 && solid[place + 1]) join(place, place + 1)
  }

  for (let place = 0; place < roof; place++) {
    if (solid[place]) hang(place)
  }
  const fallen: number[] = []
  for (const { place, real } of hits.reverse()) {
    if (!real) {
      fallen.push(0)
      continue
    }
    const before = size[find(roof)]
    solid[place] = true
    hang(place)
    fallen.push(Math.max(0, size[find(roof)] - before - 1))
  }
  return fallen.reverse().join("\n")
}
