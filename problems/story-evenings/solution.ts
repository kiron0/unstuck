function solve(input: string) {
  const [, k, ...chapters] = input.trim().split(/\s+/).map(Number)

  const evenings = (limit: number) => {
    let count = 1
    let pages = 0
    for (const chapter of chapters) {
      if (pages + chapter > limit) {
        count++
        pages = 0
      }
      pages += chapter
    }
    return count
  }

  let longest = 0
  let all = 0
  for (const chapter of chapters) {
    longest = Math.max(longest, chapter)
    all += chapter
  }

  let low = longest
  let high = all
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (evenings(middle) <= k) high = middle
    else low = middle + 1
  }

  return `${low} ${evenings(low)}`
}
