function solve(input: string) {
  const [[n], ...pins] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const points = new Map<number, number>()
  const parents: number[] = []
  let groups = 0

  function point(name: number) {
    const known = points.get(name)
    if (known !== undefined) return known
    points.set(name, parents.length)
    parents.push(parents.length)
    groups++
    return parents.length - 1
  }

  function find(item: number) {
    while (parents[item] !== item) {
      parents[item] = parents[parents[item]]
      item = parents[item]
    }
    return item
  }

  function join(a: number, b: number) {
    const first = find(a)
    const second = find(b)
    if (first === second) return
    parents[first] = second
    groups--
  }

  for (const [row, column] of pins) {
    join(point(row * 2), point(column * 2 + 1))
  }

  return n - groups
}
