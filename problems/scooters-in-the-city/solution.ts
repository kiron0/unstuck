function solve(input: string) {
  const [[r, c], ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const wide = c + 1
  const blocks = new Float64Array((r + 1) * wide)
  const counts = new Int32Array((r + 1) * wide)

  const add = (row: number, column: number, more: number) => {
    for (let y = row; y <= r; y += y & -y) {
      for (let x = column; x <= c; x += x & -x) blocks[y * wide + x] += more
    }
  }
  const corner = (row: number, column: number) => {
    let sum = 0
    for (let y = row; y > 0; y -= y & -y) {
      for (let x = column; x > 0; x -= x & -x) sum += blocks[y * wide + x]
    }
    return sum
  }
  const inside = (top: number, left: number, bottom: number, right: number) => {
    return corner(bottom, right) - corner(top - 1, right) - corner(bottom, left - 1) + corner(top - 1, left - 1)
  }

  const answers: number[] = []
  for (const [kind, first, second, third, fourth] of events) {
    if (kind === 2) answers.push(inside(first, second, third, fourth))
    else {
      const at = first * wide + second
      add(first, second, third - counts[at])
      counts[at] = third
    }
  }

  return answers.join("\n")
}
