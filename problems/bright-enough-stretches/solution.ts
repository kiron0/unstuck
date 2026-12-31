const BITS = 30

function solve(input: string) {
  const [[n, k], switches] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const branch = new Int32Array(2 * ((n + 1) * BITS + 2))
  const count = new Int32Array((n + 1) * BITS + 2)
  let used = 1

  const add = (value: number) => {
    let at = 1
    for (let bit = BITS - 1; bit >= 0; bit--) {
      const step = 2 * at + ((value >> bit) & 1)
      if (!branch[step]) branch[step] = ++used
      at = branch[step]
      count[at]++
    }
  }

  const partners = (value: number) => {
    let at = 1
    let good = 0
    for (let bit = BITS - 1; bit >= 0; bit--) {
      const other = 1 - ((value >> bit) & 1)
      if ((k >> bit) & 1) at = branch[2 * at + other]
      else {
        good += count[branch[2 * at + other]]
        at = branch[2 * at + 1 - other]
      }
    }
    return good + count[at]
  }

  let value = 0
  let stretches = 0
  add(0)
  for (const number of switches) {
    value ^= number
    stretches += partners(value)
    add(value)
  }

  return stretches
}
