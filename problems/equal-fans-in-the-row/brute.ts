function solve(input: string) {
  const row = input.trim()
  if (row.length > 3000) throw new Error("Too many fans for this way")
  let best = [0, 0]
  for (let start = 0; start < row.length; start++) {
    let red = 0
    for (let end = start; end < row.length; end++) {
      if (row[end] === "R") red++
      const length = end - start + 1
      if (2 * red === length && length > best[0]) best = [length, start + 1]
    }
  }
  return best.join(" ")
}
