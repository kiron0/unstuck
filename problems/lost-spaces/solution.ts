function solve(input: string) {
  const [text, , ...words] = input.trim().split("\n")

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

  const fewest = Array<number>(text.length).fill(Infinity).concat(0)
  const ways = Array<number>(text.length).fill(0).concat(1)
  for (let from = text.length - 1; from >= 0; from--) {
    let node = 0
    for (let to = from + 1; to <= text.length; to++) {
      node = child[26 * node + text.charCodeAt(to - 1) - 97]
      if (!node) break
      if (!ends[node] || fewest[to] + 1 > fewest[from]) continue
      if (fewest[to] + 1 < fewest[from]) [fewest[from], ways[from]] = [fewest[to] + 1, ways[to]]
      else ways[from] = (ways[from] + ways[to]) % 1000000007
    }
  }

  return fewest[0] === Infinity ? -1 : `${fewest[0]} ${ways[0]}`
}
