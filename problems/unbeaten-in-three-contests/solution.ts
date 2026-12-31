function solve(input: string) {
  const [[n], ...bakers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  bakers.sort((p, q) => p[0] - q[0])

  const tree = new Array<number>(n + 1).fill(Infinity)
  let unbeaten = 0
  for (const [, second, third] of bakers) {
    let best = Infinity
    for (let place = second - 1; place > 0; place -= place & -place) {
      best = Math.min(best, tree[place])
    }
    if (best > third) unbeaten++

    for (let place = second; place <= n; place += place & -place) {
      tree[place] = Math.min(tree[place], third)
    }
  }

  return String(unbeaten)
}
