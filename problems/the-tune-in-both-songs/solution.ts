function solve(input: string) {
  const [first, second] = input.trim().split("\n")
  const most = 2 * first.length + 1
  const ways = new Int32Array(26 * most)
  const link = new Int32Array(most)
  const size = new Int32Array(most)
  const note = (letter: string) => letter.charCodeAt(0) - 97
  link[0] = -1
  let places = 1
  let last = 0

  const add = (letter: number) => {
    const now = places++
    size[now] = size[last] + 1
    let place = last
    while (place >= 0 && !ways[26 * place + letter]) {
      ways[26 * place + letter] = now
      place = link[place]
    }
    last = now
    if (place < 0) return
    const next = ways[26 * place + letter]
    if (size[next] === size[place] + 1) {
      link[now] = next
      return
    }
    const copy = places++
    size[copy] = size[place] + 1
    link[copy] = link[next]
    ways.copyWithin(26 * copy, 26 * next, 26 * next + 26)
    while (place >= 0 && ways[26 * place + letter] === next) {
      ways[26 * place + letter] = copy
      place = link[place]
    }
    link[next] = copy
    link[now] = copy
  }

  for (const letter of first) add(note(letter))

  let place = 0
  let length = 0
  let best = 0
  let end = 0
  for (let i = 0; i < second.length; i++) {
    const letter = note(second[i])
    while (place && !ways[26 * place + letter]) {
      place = link[place]
      length = size[place]
    }
    if (ways[26 * place + letter]) {
      place = ways[26 * place + letter]
      length++
    }
    if (length > best) {
      best = length
      end = i + 1
    }
  }

  return `${best}\n${second.slice(end - best, end) || "-"}`
}
