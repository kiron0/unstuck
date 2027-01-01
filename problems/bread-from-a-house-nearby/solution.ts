function solve(input: string) {
  const [[n], prices, ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const build = (values: number[]) => {
    const tree = [...new Array<number>(n).fill(0), ...values]
    for (let i = n - 1; i > 0; i--) tree[i] = Math.min(tree[2 * i], tree[2 * i + 1])
    return tree
  }

  const change = (tree: number[], place: number, value: number) => {
    let i = place - 1 + n
    tree[i] = value
    while (i > 1) {
      i >>= 1
      tree[i] = Math.min(tree[2 * i], tree[2 * i + 1])
    }
  }

  const smallest = (tree: number[], first: number, last: number) => {
    let low = Infinity
    for (let l = first - 1 + n, r = last + n; l < r; l >>= 1, r >>= 1) {
      if (l & 1) low = Math.min(low, tree[l++])
      if (r & 1) low = Math.min(low, tree[--r])
    }
    return low
  }

  const before = build(prices.map((price, i) => price - (i + 1)))
  const after = build(prices.map((price, i) => price + (i + 1)))
  const answers: number[] = []
  for (const [kind, house, price] of events) {
    if (kind === 1) {
      change(before, house, price - house)
      change(after, house, price + house)
      continue
    }
    const left = smallest(before, 1, house) + house
    const right = smallest(after, house, n) - house
    answers.push(Math.min(left, right))
  }

  return answers.join("\n")
}
