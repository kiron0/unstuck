function solve(input: string) {
  const row = [...input.trim()].map((tile) => tile.charCodeAt(0) - 97)
  const size = new Int32Array(row.length + 2)
  const link = new Int32Array(row.length + 2)
  const count = new Int32Array(row.length + 2)
  const larger = new Int32Array(26 * (row.length + 2))
  size[0] = -1
  let parts = 2
  let longest = 1

  const fitting = (part: number, end: number) => {
    while (row[end - size[part] - 1] !== row[end]) part = link[part]
    return part
  }

  for (let end = 0; end < row.length; end++) {
    const tile = row[end]
    const inner = fitting(longest, end)
    if (!larger[26 * inner + tile]) {
      size[parts] = size[inner] + 2
      link[parts] = inner ? larger[26 * fitting(link[inner], end) + tile] : 1
      larger[26 * inner + tile] = parts++
    }
    longest = larger[26 * inner + tile]
    count[longest]++
  }

  let value = 0
  for (let part = parts - 1; part > 1; part--) {
    count[link[part]] += count[part]
    value = Math.max(value, size[part] * count[part])
  }
  return `${parts - 2} ${value}`
}
