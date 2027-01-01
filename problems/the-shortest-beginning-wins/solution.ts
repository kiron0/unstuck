function solve(input: string) {
  const items = input.trim().split(/\s+/)
  const n = Number(items[0])
  const starts = items.slice(2, n + 2)
  const words = items.slice(n + 2)

  const letters = starts.reduce((sum, start) => sum + start.length, 0)
  const next = new Int32Array((letters + 1) * 26)
  const complete = new Uint8Array(letters + 1)
  let count = 1

  function add(start: string) {
    let place = 0
    for (let i = 0; i < start.length; i++) {
      const branch = place * 26 + start.charCodeAt(i) - 97
      if (next[branch] === 0) next[branch] = count++
      place = next[branch]
      if (complete[place]) return
    }
    complete[place] = 1
  }

  function shorten(word: string) {
    let place = 0
    for (let i = 0; i < word.length; i++) {
      place = next[place * 26 + word.charCodeAt(i) - 97]
      if (place === 0) return word
      if (complete[place]) return word.slice(0, i + 1)
    }
    return word
  }

  starts.forEach(add)
  return words.map(shorten).join(" ")
}
