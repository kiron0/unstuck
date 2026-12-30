function solve(input: string) {
  const [, ...words] = input.trim().split("\n")
  const same = (word: string, from: number, to: number) => {
    while (from < to) if (word[from++] !== word[to--]) return false
    return true
  }

  const children: Record<string, number>[] = [{}]
  const ends = [0]
  const longer = [0]
  for (const word of words) {
    let node = 0
    for (let i = word.length - 1; i >= 0; i--) {
      if (same(word, 0, i)) longer[node]++
      if (!children[node][word[i]]) {
        children[node][word[i]] = children.length
        children.push({})
        ends.push(0)
        longer.push(0)
      }
      node = children[node][word[i]]
    }
    ends[node]++
  }

  let pairs = 0
  for (const word of words) {
    let node: number | undefined = 0
    for (let i = 0; i < word.length && node !== undefined; i++) {
      if (ends[node] && same(word, i, word.length - 1)) pairs += 1
      node = children[node][word[i]]
    }
    if (node === undefined) continue
    pairs += ends[node] + longer[node]
    if (same(word, 0, word.length - 1)) pairs -= 1
  }

  return pairs
}
