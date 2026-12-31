function border(row: number[], height: number) {
  let low = 0
  let high = row.length

  while (low < high) {
    const middle = (low + high) >> 1
    if (row[middle] >= height) high = middle
    else low = middle + 1
  }

  return low
}

function solve(input: string) {
  const [, row, questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  return questions
    .map((height) => {
      const first = border(row, height) + 1
      const last = border(row, height + 1)
      return first > last ? "none" : `${first} ${last}`
    })
    .join("\n")
}
