const LETTERS = 20
const NEVER = -1

function solve(input: string) {
  const row = input.trim()
  const first = new Int32Array(2 ** LETTERS).fill(NEVER)
  first[0] = 0
  let bits = 0
  let longest = 0

  for (let place = 1; place <= row.length; place++) {
    bits ^= 1 << (row.charCodeAt(place - 1) - 97)
    if (first[bits] !== NEVER) longest = Math.max(longest, place - first[bits])
    for (let letter = 0; letter < LETTERS; letter++) {
      const start = first[bits ^ (1 << letter)]
      if (start !== NEVER) longest = Math.max(longest, place - start)
    }
    if (first[bits] === NEVER) first[bits] = place
  }

  return longest
}
