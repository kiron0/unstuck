function solve(input: string) {
  const [start, ...events] = input.trim().split("\n")
  const n = Number(start.split(" ")[0])

  const parent = Array.from({ length: n + 1 }, (_, hut) => hut)
  const higher = Array<number>(n + 1).fill(0)
  const size = Array<number>(n + 1).fill(1)
  const climb = (hut: number) => {
    let sum = 0
    while (parent[hut] !== hut) {
      sum += higher[hut]
      hut = parent[hut]
    }
    return [hut, sum]
  }
  const link = (child: number, root: number, difference: number) => {
    parent[child] = root
    higher[child] = difference
    size[root] += size[child]
  }

  const answers: (string | number)[] = []
  for (const event of events) {
    const [kind, a, b, d] = event.split(" ")
    const [first, one] = climb(Number(a))
    const [second, other] = climb(Number(b))
    if (kind === "?") {
      answers.push(first === second ? other - one : "unknown")
    } else if (first === second) {
      if (other - one !== Number(d)) answers.push("wrong")
    } else {
      const gap = Number(d) + one - other
      if (size[first] < size[second]) link(first, second, -gap)
      else link(second, first, gap)
    }
  }

  return answers.join("\n")
}
