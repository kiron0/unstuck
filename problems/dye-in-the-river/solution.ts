function solve(input: string) {
  const [first, second, ...events] = input.trim().split("\n")
  const n = parseInt(first)
  const next = [0, 0, ...second.split(" ").map(Number)]

  const size = Array<number>(n + 1).fill(1)
  for (let point = n; point > 1; point--) size[next[point]] += size[point]

  const place = Array<number>(n + 1).fill(1)
  const open = Array<number>(n + 1).fill(2)
  for (let point = 2; point <= n; point++) {
    place[point] = open[next[point]]
    open[next[point]] += size[point]
    open[point] = place[point] + 1
  }

  const tree = Array<number>(n + 1).fill(0)
  const total = (end: number) => {
    let sum = 0
    for (let i = end; i > 0; i -= i & -i) sum += tree[i]
    return sum
  }

  const answers: number[] = []
  for (const event of events) {
    const [kind, ...values] = event.split(" ")
    const [point, litres] = values.map(Number)
    if (kind === "+") for (let i = place[point]; i <= n; i += i & -i) tree[i] += litres
    else answers.push(total(place[point] + size[point] - 1) - total(place[point] - 1))
  }

  return answers.join("\n")
}
