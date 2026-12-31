function check(rows: string[]) {
  const notes = new Set<string>()
  for (let row = 0; row < 9; row++) {
    for (let column = 0; column < 9; column++) {
      const fabric = rows[row][column]
      if (fabric === ".") continue
      const block = Math.floor(row / 3) * 3 + Math.floor(column / 3)
      for (const group of [`row ${row}`, `column ${column}`, `block ${block}`]) {
        const note = `${group} has ${fabric}`
        if (notes.has(note)) return "clash"
        notes.add(note)
      }
    }
  }
  return "fine"
}

function solve(input: string) {
  const [count, ...rows] = input.trim().split("\n")

  const answers: string[] = []
  for (let quilt = 0; quilt < Number(count); quilt++) {
    answers.push(check(rows.slice(9 * quilt, 9 * quilt + 9)))
  }

  return answers.join("\n")
}
