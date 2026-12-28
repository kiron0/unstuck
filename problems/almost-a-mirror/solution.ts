function solve(input: string) {
  const row = input.trim()

  let longest = 0
  let from = 0
  for (let centre = 0; centre < row.length; centre++) {
    for (let right = centre; right <= centre + 1; right++) {
      let low = centre
      let high = right
      let wrong = 0
      while (low >= 0 && high < row.length) {
        if (row[low] !== row[high]) wrong++
        if (wrong > 1) break
        low--
        high++
      }
      if (high - low - 1 > longest) {
        longest = high - low - 1
        from = low + 1
      }
    }
  }

  return `${longest} ${from + 1}`
}
