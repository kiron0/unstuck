function solve(input: string) {
  const [scarf, , ...words] = input.trim().split("\n")

  const next = new Int32Array(26 * (200000 + 1))
  let nodes = 1
  const last = words.map((word) => {
    let node = 0
    for (let i = 0; i < word.length; i++) {
      const step = 26 * node + word.charCodeAt(i) - 97
      if (!next[step]) next[step] = nodes++
      node = next[step]
    }
    return node
  })

  const link = new Int32Array(nodes)
  const order = [0]
  for (const node of order) {
    for (let letter = 0; letter < 26; letter++) {
      const child = next[26 * node + letter]
      const other = node ? next[26 * link[node] + letter] : 0
      if (child) {
        link[child] = other
        order.push(child)
      } else {
        next[26 * node + letter] = other
      }
    }
  }

  const seen = new Int32Array(nodes)
  let at = 0
  for (let i = 0; i < scarf.length; i++) {
    at = next[26 * at + scarf.charCodeAt(i) - 97]
    seen[at]++
  }
  for (const node of order.reverse()) {
    seen[link[node]] += seen[node]
  }

  return last.map((node) => seen[node]).join("\n")
}
