function gcd(a: number, b: number) {
  while (b) {
    const rest = a % b
    a = b
    b = rest
  }
  return a
}

function solve(input: string) {
  const [[n], beams, ...plan] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const tree = new Int32Array(2 * n)
  tree.set(beams, n)
  for (let part = n - 1; part > 0; part--) tree[part] = gcd(tree[2 * part], tree[2 * part + 1])

  const fits = (from: number, to: number, x: number) => {
    let bad = 0
    for (let l = from + n - 1, r = to + n; l < r; l >>= 1, r >>= 1) {
      for (const part of [l & 1 ? l++ : 0, r & 1 ? --r : 0]) {
        if (part === 0 || tree[part] % x === 0) continue
        if (bad) return false
        bad = part
      }
    }

    while (bad && bad < n) {
      const left = tree[2 * bad] % x !== 0
      const right = tree[2 * bad + 1] % x !== 0
      if (left && right) return false
      bad = left ? 2 * bad : 2 * bad + 1
    }
    return true
  }

  const answers: string[] = []
  for (const [kind, a, b, x] of plan) {
    if (kind === 1) {
      answers.push(fits(a, b, x) ? "yes" : "no")
      continue
    }
    const length = b
    tree[a + n - 1] = length
    for (let up = (a + n - 1) >> 1; up > 0; up >>= 1) {
      tree[up] = gcd(tree[2 * up], tree[2 * up + 1])
    }
  }

  return answers.join("\n")
}
