function solve(input: string) {
  const [[n], colours, ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const tree = new Int32Array(2 * n)
  colours.forEach((colour, i) => (tree[n + i] = 1 << colour))
  for (let at = n - 1; at > 0; at--) tree[at] = tree[2 * at] | tree[2 * at + 1]

  function paint(board: number, colour: number) {
    let at = n + board - 1
    tree[at] = 1 << colour
    for (at >>= 1; at > 0; at >>= 1) tree[at] = tree[2 * at] | tree[2 * at + 1]
  }

  function count(from: number, to: number) {
    let seen = 0
    let left = n + from - 1
    let right = n + to
    while (left < right) {
      if (left & 1) seen |= tree[left++]
      if (right & 1) seen |= tree[--right]
      left >>= 1
      right >>= 1
    }

    let different = 0
    for (; seen !== 0; seen &= seen - 1) different++
    return different
  }

  const results: number[] = []
  for (const [kind, first, second] of events) {
    if (kind === 1) paint(first, second)
    else results.push(count(first, second))
  }

  return results.join("\n")
}
