function solve(input: string) {
  const word = input.trim()
  const n = word.length
  let equal = 0
  while (equal < n - 1 - equal && word[equal] === word[n - 1 - equal]) equal++

  const middle = word.slice(equal, n - equal)
  const backwards = [...middle].reverse().join("")
  const front = middle.slice(0, mirrorStart(middle, backwards))
  const back = backwards.slice(0, mirrorStart(backwards, middle))
  const inner = longer(front, back)

  return word.slice(0, equal) + inner + word.slice(n - equal)
}

function longer(a: string, b: string) {
  if (a.length !== b.length) return a.length > b.length ? a : b
  return a < b ? a : b
}

function mirrorStart(text: string, backwards: string) {
  const joined = `${text}#${backwards}`
  const shared = new Int32Array(joined.length)
  for (let i = 1; i < joined.length; i++) {
    let length = shared[i - 1]
    while (length > 0 && joined[i] !== joined[length]) length = shared[length - 1]
    if (joined[i] === joined[length]) length++
    shared[i] = length
  }
  return shared[joined.length - 1]
}
