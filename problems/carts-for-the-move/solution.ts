function solve(input: string) {
  const [, ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const longest = 1000000
  const fixed = new Float64Array(2 ** 21).fill(Infinity)
  const rate = new Float64Array(2 ** 21)
  const answers: number[] = []

  const add = (a: number, b: number) => {
    let [place, left, right] = [1, 0, longest]
    const cheaper = (x: number) => a + b * x < fixed[place] + rate[place] * x
    while (left <= right) {
      const middle = (left + right) >> 1
      if (cheaper(middle)) {
        const [oldFixed, oldRate] = [fixed[place], rate[place]]
        fixed[place] = a
        rate[place] = b
        a = oldFixed
        b = oldRate
      }
      if (cheaper(left)) {
        right = middle - 1
        place = 2 * place
      } else if (cheaper(right)) {
        left = middle + 1
        place = 2 * place + 1
      } else return
    }
  }

  const ask = (x: number) => {
    let [place, left, right] = [1, 0, longest]
    let best = Infinity
    while (left <= right) {
      const middle = (left + right) >> 1
      best = Math.min(best, fixed[place] + rate[place] * x)
      if (x === middle) break
      if (x < middle) right = middle - 1
      else left = middle + 1
      place = x < middle ? 2 * place : 2 * place + 1
    }
    return best
  }

  for (const [kind, a, b] of events) {
    if (kind === 1) add(a, b)
    else answers.push(ask(a))
  }
  return answers.join("\n")
}
