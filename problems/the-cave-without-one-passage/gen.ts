function build(parents: number[], questions: number[]) {
  return [[parents.length + 1, questions.length], parents, questions].map((line) => line.join(" ")).join("\n")
}

function tree(n: number, parent: (hall: number) => number) {
  return Array.from({ length: n - 1 }, (_, i) => parent(i + 2))
}

function renamed(random: Random, parents: number[]) {
  const n = parents.length + 1
  const names = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = n; i > 2; i--) {
    const j = random(2, i)
    const name = names[i]
    names[i] = names[j]
    names[j] = name
  }
  const result = new Array<number>(n - 1).fill(0)
  parents.forEach((parent, i) => (result[names[i + 2] - 2] = names[parent]))
  return result
}

function ask(random: Random, n: number, q: number) {
  return Array.from({ length: q }, () => random(2, n))
}

function small(random: Random) {
  const n = random(2, 12)
  const reach = random(1, n)
  const parents = tree(n, (hall) => random(Math.max(1, hall - reach), hall - 1))
  return build(renamed(random, parents), ask(random, n, random(1, 6)))
}

function large(random: Random) {
  const n = 200000
  const parents = tree(n, (hall) => random(Math.max(1, hall - 50), hall - 1))
  return build(renamed(random, parents), ask(random, n, n))
}

function edges(random: Random) {
  const n = 200000
  const all = Array.from({ length: n - 1 }, (_, i) => i + 2)
  return [
    build([1], [2]),
    build([1, 1], [2, 3, 2]),
    build([1, 2], [2, 3]),
    build([3, 1], [2, 3]),
    build([1, 2, 3, 1, 5, 6], [2, 3, 4, 5, 6, 7]),
    build(tree(n, (hall) => hall - 1), all),
    build(tree(n, (hall) => (hall === n ? 1 : hall + 1)), all),
    build(tree(n, () => 1), all),
    build(tree(n, (hall) => Math.max(1, hall - 2)), all),
    build(tree(n, (hall) => Math.floor(hall / 2)), ask(random, n, n)),
    build(renamed(random, tree(n, (hall) => random(1, hall - 1))), ask(random, n, n)),
    build(renamed(random, tree(n, (hall) => (hall <= n / 2 ? hall - 1 : random(1, n / 2)))), ask(random, n, n)),
  ]
}
