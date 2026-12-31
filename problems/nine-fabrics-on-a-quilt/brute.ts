function solve(input: string) {
  const [count, ...lines] = input.trim().split("\n")
  const answers: string[] = []
  for (let quilt = 0; quilt < Number(count); quilt++) {
    const patches: [number, number, string][] = []
    for (let row = 0; row < 9; row++) {
      for (let column = 0; column < 9; column++) {
        const fabric = lines[9 * quilt + row][column]
        if (fabric !== ".") patches.push([row, column, fabric])
      }
    }
    const stripe = (place: number) => (place < 3 ? 0 : place < 6 ? 1 : 2)
    const wrong = patches.some(([row, column, fabric], i) =>
      patches.slice(i + 1).some(([otherRow, otherColumn, other]) =>
        fabric === other &&
        (row === otherRow || column === otherColumn || (stripe(row) === stripe(otherRow) && stripe(column) === stripe(otherColumn)))))
    answers.push(wrong ? "clash" : "fine")
  }
  return answers.join("\n")
}
