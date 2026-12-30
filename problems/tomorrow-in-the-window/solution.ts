function solve(input: string) {
  const [, ...row] = input.trim().split(/\s+/).map(Number)

  let place = row.length - 2
  while (place >= 0 && row[place] >= row[place + 1]) place--

  if (place >= 0) {
    let other = row.length - 1
    while (row[other] <= row[place]) other--
    ;[row[place], row[other]] = [row[other], row[place]]
  }

  const end = row.splice(place + 1).reverse()
  return row.concat(end).join(" ")
}
