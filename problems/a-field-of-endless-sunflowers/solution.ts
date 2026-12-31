function solve(input: string) {
  const [a, b] = input.trim().split("\n").map((line) => [...line].map(Number))

  const digits = new Array<number>(a.length + b.length).fill(0)
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      digits[i + j + 1] += a[i] * b[j]
    }
  }

  for (let place = digits.length - 1; place > 0; place--) {
    digits[place - 1] += Math.floor(digits[place] / 10)
    digits[place] %= 10
  }

  return digits.join("").replace(/^0+(?=\d)/, "")
}
