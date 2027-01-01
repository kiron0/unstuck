function solve(input: string) {
  const stamps = input.trim()
  const left = [...new Set(stamps)].map((letter) => stamps.split(letter).length - 1)

  function words(): number {
    let count = 0
    for (let kind = 0; kind < left.length; kind++) {
      if (left[kind] === 0) continue
      left[kind]--
      count += 1 + words()
      left[kind]++
    }
    return count
  }

  return words()
}
