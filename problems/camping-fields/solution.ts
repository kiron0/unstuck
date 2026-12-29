function solve(input: string) {
  const [first, second, ...events] = input.trim().split("\n")
  const n = Number(first.split(" ")[0])
  let size = 1
  while (size < n) size *= 2

  const most = new Int32Array(2 * size).fill(-1)
  most.set(second.split(" ").map(Number), size)
  const repair = (node: number) => (most[node] = Math.max(most[2 * node], most[2 * node + 1]))
  for (let node = size - 1; node > 0; node--) repair(node)

  const add = (leaf: number, places: number) => {
    most[leaf] += places
    for (let node = leaf >> 1; node > 0; node >>= 1) repair(node)
  }

  const stays: number[][] = []
  const answers: number[] = []
  for (const event of events) {
    const value = Number(event.slice(2))
    if (event[0] === "-") {
      const [leaf, group] = stays[value - 1]
      add(leaf, group)
      continue
    }

    const group = value
    let node = most[1] < group ? 0 : 1
    while (node && node < size) {
      node *= 2
      if (most[node] < group) node++
    }
    if (node) add(node, -group)
    stays.push([node, group])
    answers.push(node && node - size + 1)
  }

  return answers.join("\n")
}
