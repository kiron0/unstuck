const DIGITS = 18
const SIZE = 2 ** DIGITS

function solve(input: string) {
  const [, cards, changes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const counts = new Int32Array(SIZE * 2)
  for (const card of cards) counts[card + SIZE] = 1
  for (let place = SIZE - 1; place > 0; place--) {
    counts[place] = counts[place * 2] + counts[place * 2 + 1]
  }

  let shift = 0
  const answers = changes.map((change) => {
    shift ^= change
    let place = 1
    let missing = 0
    for (let value = SIZE / 2; value >= 1; value /= 2) {
      const digit = shift & value ? 1 : 0
      const near = place * 2 + digit
      if (counts[near] < value) {
        place = near
      } else {
        place = near ^ 1
        missing += value
      }
    }
    return missing
  })

  return answers.join(" ")
}
