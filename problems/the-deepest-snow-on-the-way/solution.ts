function solve(input: string) {
  const [n, , ...data] = input.trim().split(/\s+/).map(Number)
  const joined: number[][] = Array.from({ length: n + 1 }, () => [])
  let at = n
  for (; at < 3 * n - 2; at += 2) {
    joined[data[at]].push(data[at + 1])
    joined[data[at + 1]].push(data[at])
  }

  const above = new Int32Array(n + 1)
  const level = new Int32Array(n + 1)
  const order = [1]
  for (const hut of order) {
    for (const next of joined[hut]) {
      if (next === above[hut]) continue
      above[next] = hut
      level[next] = level[hut] + 1
      order.push(next)
    }
  }

  const size = new Int32Array(n + 1).fill(1)
  const main = new Int32Array(n + 1)
  size[0] = 0
  for (let i = n - 1; i > 0; i--) {
    const hut = order[i]
    const up = above[hut]
    size[up] += size[hut]
    if (size[hut] > size[main[up]]) main[up] = hut
  }

  const top = new Int32Array(n + 1)
  const place = new Int32Array(n + 1)
  const tree = new Int32Array(2 * n)
  let free = n
  for (const start of order) {
    if (top[start]) continue
    for (let hut = start; hut; hut = main[hut]) {
      top[hut] = start
      place[hut] = free
      tree[free++] = data[hut - 1]
    }
  }
  for (let i = n - 1; i > 0; i--) tree[i] = Math.max(tree[2 * i], tree[2 * i + 1])

  const deepest = (low: number, high: number) => {
    let most = 0
    for (high++; low < high; low >>= 1, high >>= 1) {
      if (low & 1) most = Math.max(most, tree[low++])
      if (high & 1) most = Math.max(most, tree[--high])
    }
    return most
  }

  const answers: number[] = []
  for (; at < data.length; at += 3) {
    let a = data[at + 1]
    let b = data[at + 2]
    if (data[at] === 1) {
      let i = place[a]
      tree[i] = b
      while (i > 1) {
        i >>= 1
        tree[i] = Math.max(tree[2 * i], tree[2 * i + 1])
      }
      continue
    }
    let most = 0
    while (top[a] !== top[b]) {
      if (level[top[a]] < level[top[b]]) [a, b] = [b, a]
      most = Math.max(most, deepest(place[top[a]], place[a]))
      a = above[top[a]]
    }
    if (place[a] > place[b]) [a, b] = [b, a]
    answers.push(Math.max(most, deepest(place[a], place[b])))
  }

  return answers.join("\n")
}
