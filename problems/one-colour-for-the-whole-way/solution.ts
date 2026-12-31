const colours = 20

function solve(input: string) {
  const [[n, q], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const links: [number, number][][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b, colour] of lines.slice(0, n - 1)) {
    links[a].push([b, colour])
    links[b].push([a, colour])
  }

  const above = [new Int32Array(n + 1)]
  const depth = new Int32Array(n + 1)
  const counts = new Int32Array((n + 1) * (colours + 1))
  const huts = [1]
  for (const hut of huts) {
    for (const [next, colour] of links[hut]) {
      if (next === above[0][hut]) continue
      above[0][next] = hut
      depth[next] = depth[hut] + 1
      for (let c = 1; c <= colours; c++) counts[next * (colours + 1) + c] = counts[hut * (colours + 1) + c]
      counts[next * (colours + 1) + colour]++
      huts.push(next)
    }
  }
  while (2 ** above.length < n) {
    const last = above[above.length - 1]
    above.push(last.map((hut) => last[hut]))
  }

  const meet = (a: number, b: number) => {
    if (depth[a] < depth[b]) [a, b] = [b, a]
    for (let i = 0; i < above.length; i++) {
      if (((depth[a] - depth[b]) >> i) & 1) a = above[i][a]
    }
    for (let i = above.length - 1; i >= 0; i--) {
      if (above[i][a] === above[i][b]) continue
      a = above[i][a]
      b = above[i][b]
    }
    return a === b ? a : above[0][a]
  }

  const count = (hut: number, colour: number) => counts[hut * (colours + 1) + colour]
  return lines
    .slice(n - 1, n - 1 + q)
    .map(([a, b]) => {
      const top = meet(a, b)
      let most = 0
      for (let colour = 1; colour <= colours; colour++) {
        most = Math.max(most, count(a, colour) + count(b, colour) - 2 * count(top, colour))
      }
      return depth[a] + depth[b] - 2 * depth[top] - most
    })
    .join("\n")
}
