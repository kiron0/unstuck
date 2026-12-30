type Rope = { a: number; b: number; from: number; to: number }

function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [n, q] = first.split(" ").map(Number)

  const ropes: Rope[] = []
  const tied = new Map<number, Rope>()
  lines.forEach((line, i) => {
    const [sign, one, other] = line.split(" ")
    const a = Math.min(Number(one), Number(other))
    const b = Math.max(Number(one), Number(other))
    if (sign === "+") {
      const rope = { a, b, from: i, to: q - 1 }
      ropes.push(rope)
      tied.set(a * (n + 1) + b, rope)
    } else {
      tied.get(a * (n + 1) + b)!.to = i - 1
    }
  })

  const leader = Array.from({ length: n + 1 }, (_, i) => i)
  const size = new Int32Array(n + 1).fill(1)
  const joined: number[] = []
  const find = (boat: number) => {
    while (leader[boat] !== boat) boat = leader[boat]
    return boat
  }
  const join = (a: number, b: number) => {
    let large = find(a)
    let little = find(b)
    if (large === little) return
    if (size[large] < size[little]) [large, little] = [little, large]
    leader[little] = large
    size[large] += size[little]
    joined.push(little)
  }

  const groups: number[] = []
  const visit = (from: number, to: number, open: Rope[]) => {
    const before = joined.length
    const rest: Rope[] = []
    for (const rope of open) {
      if (rope.from <= from && to <= rope.to) join(rope.a, rope.b)
      else rest.push(rope)
    }
    if (from === to) {
      groups.push(n - joined.length)
    } else {
      const middle = (from + to) >> 1
      visit(from, middle, rest.filter((rope) => rope.from <= middle))
      visit(middle + 1, to, rest.filter((rope) => rope.to > middle))
    }
    while (joined.length > before) {
      const little = joined.pop()!
      size[leader[little]] -= size[little]
      leader[little] = little
    }
  }

  visit(0, q - 1, ropes.filter((rope) => rope.from <= rope.to))
  return groups.join("\n")
}
