type Node = { next: Map<string, Node>; name: number }

function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [rows, columns] = first.split(" ").map(Number)
  const floor = lines.slice(0, rows).map((line) => [...line])

  const root: Node = { next: new Map(), name: 0 }
  lines.slice(rows).forEach((name, i) => {
    let node = root
    for (const letter of name) {
      if (!node.next.has(letter)) node.next.set(letter, { next: new Map(), name: 0 })
      node = node.next.get(letter)!
    }
    node.name = i + 1
  })

  const found = new Set<number>()
  const walk = (row: number, column: number, before: Node) => {
    const letter = floor[row]?.[column]
    const node = before.next.get(letter)
    if (!node) return

    if (node.name) found.add(node.name)
    floor[row][column] = ""
    walk(row - 1, column, node)
    walk(row + 1, column, node)
    walk(row, column - 1, node)
    walk(row, column + 1, node)
    floor[row][column] = letter
    if (!node.next.size) before.next.delete(letter)
  }

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) walk(row, column, root)
  }

  if (!found.size) return 0
  return `${found.size}\n${[...found].sort((one, other) => one - other).join(" ")}`
}
