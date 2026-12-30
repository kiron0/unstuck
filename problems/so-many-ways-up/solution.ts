function solve(input: string) {
  const [, peaks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const mod = 1000000007
  const heights = [...new Set(peaks)].sort((one, other) => one - other)
  const ranks = new Map(heights.map((height, i) => [height, i]))
  let size = 1
  while (size < heights.length) size *= 2
  const lengths = new Int32Array(2 * size)
  const counts = new Int32Array(2 * size)

  for (const peak of peaks) {
    const rank = ranks.get(peak)!
    let length = 0
    let count = 0
    const join = (place: number) => {
      if (lengths[place] > length) {
        length = lengths[place]
        count = counts[place]
      } else if (lengths[place] === length) count = (count + counts[place]) % mod
    }

    let left = size
    for (let right = size + rank; left < right; left >>= 1, right >>= 1) {
      if (left & 1) join(left++)
      if (right & 1) join(--right)
    }
    if (!length) count = 1
    length++
    join(size + rank)

    for (let place = size + rank; place; place >>= 1) {
      lengths[place] = length
      counts[place] = count
      if (place > 1) join(place ^ 1)
    }
  }

  return `${lengths[1]} ${counts[1]}`
}
