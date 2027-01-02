function solve(input: string) {
  const [size, stamps, ...paths] = input.trim().split("\n")
  const n = Number(size.split(" ")[0])
  const after: number[][] = Array.from({ length: n }, () => [])
  const waiting = new Int32Array(n)
  for (const path of paths) {
    const [a, b] = path.split(" ").map(Number)
    after[a - 1].push(b - 1)
    waiting[b - 1]++
  }

  const best = new Int32Array(26 * n)
  const order: number[] = []
  for (let hut = 0; hut < n; hut++) if (waiting[hut] === 0) order.push(hut)
  let answer = 0
  for (const hut of order) {
    answer = Math.max(answer, ++best[26 * hut + stamps.charCodeAt(hut) - 97])
    for (const next of after[hut]) {
      for (let letter = 0; letter < 26; letter++) {
        best[26 * next + letter] = Math.max(best[26 * next + letter], best[26 * hut + letter])
      }
      if (--waiting[next] === 0) order.push(next)
    }
  }
  return order.length === n ? answer : -1
}
