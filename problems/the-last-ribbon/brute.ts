function solve(input: string) {
  let row = input.trim().split("\n")[1]
  if (row.length > 1500) throw new Error("Too many ribbons for this way")
  while (row.length > 1) {
    let next = ""
    for (let i = 1; i < row.length; i++) {
      const pair = [row[i - 1], row[i]]
      next += pair[0] === pair[1] ? pair[0] : [..."rgb"].find((colour) => !pair.includes(colour))
    }
    row = next
  }
  return row
}
