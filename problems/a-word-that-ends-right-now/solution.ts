function solve(input: string) {
  const lines = input.trim().split("\n")
  const words = lines.slice(1, -1)
  const text = lines[lines.length - 1]
  const size = words.reduce((sum, word) => sum + word.length, 1)
  const children = new Int32Array(26 * size)
  const complete = new Uint8Array(size)
  const letter = (word: string, i: number) => word.charCodeAt(i) - 97

  let nodes = 1
  for (const word of words) {
    let node = 0
    for (let i = word.length - 1; i >= 0; i--) {
      const branch = 26 * node + letter(word, i)
      if (children[branch] === 0) children[branch] = nodes++
      node = children[branch]
    }
    complete[node] = 1
  }

  function longestAt(end: number) {
    let longest = 0
    let node = 0
    for (let back = 1; back <= end + 1; back++) {
      node = children[26 * node + letter(text, end + 1 - back)]
      if (node === 0) break
      if (complete[node]) longest = back
    }
    return longest
  }

  return Array.from(text, (_, end) => longestAt(end)).join(" ")
}
