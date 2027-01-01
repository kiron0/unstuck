function solve(input: string) {
  const [[n, q], vans, ...walks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const places = new Map<number, number[]>()
  vans.forEach((flavour, i) => {
    if (!places.has(flavour)) places.set(flavour, [])
    places.get(flavour)!.push(i + 1)
  })

  const left = new Int32Array(2 * n)
  const number = new Int32Array(2 * n)
  const join = (to: number, a: number, b: number) => {
    const stronger = number[a] >= number[b] ? a : b
    const same = left[a] === left[b]
    number[to] = same ? number[a] + number[b] : Math.abs(number[a] - number[b])
    left[to] = left[stronger]
  }
  for (let i = 0; i < n; i++) {
    left[n + i] = vans[i]
    number[n + i] = 1
  }
  for (let i = n - 1; i > 0; i--) join(i, 2 * i, 2 * i + 1)

  const upTo = (list: number[], van: number) => {
    let low = 0
    let high = list.length
    while (low < high) {
      const middle = (low + high) >> 1
      if (list[middle] <= van) low = middle + 1
      else high = middle
    }
    return low
  }

  const ruler = ([from, to]: number[]) => {
    left[0] = 0
    number[0] = 0
    for (let a = from - 1 + n, b = to + n; a < b; a >>= 1, b >>= 1) {
      if (a & 1) join(0, 0, a++)
      if (b & 1) join(0, 0, --b)
    }
    const flavour = left[0]
    const list = places.get(flavour) ?? []
    const count = upTo(list, to) - upTo(list, from - 1)
    return count * 2 > to - from + 1 ? flavour : 0
  }

  return walks.slice(0, q).map(ruler).join("\n")
}
