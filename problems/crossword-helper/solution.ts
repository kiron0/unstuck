function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const n = Number(first.split(" ")[0])
  const words = lines.slice(0, n)

  const letters = words.reduce((sum, word) => sum + word.length, 0)
  const child = new Int32Array(26 * (letters + 1))
  const ends = new Uint8Array(letters + 1)
  let nodes = 1
  for (const word of words) {
    let node = 0
    for (let i = 0; i < word.length; i++) {
      const place = 26 * node + word.charCodeAt(i) - 97
      child[place] ||= nodes++
      node = child[place]
    }
    ends[node] = 1
  }

  const count = (pattern: string, at: number, node: number): number => {
    if (at === pattern.length) return ends[node]
    if (pattern[at] !== "?") {
      const next = child[26 * node + pattern.charCodeAt(at) - 97]
      return next ? count(pattern, at + 1, next) : 0
    }
    let sum = 0
    for (let place = 26 * node; place < 26 * node + 26; place++) {
      if (child[place]) sum += count(pattern, at + 1, child[place])
    }
    return sum
  }

  return lines.slice(n).map((pattern) => count(pattern, 0, 0)).join("\n")
}
