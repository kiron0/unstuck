function solve(input: string) {
  const [digits, result] = input.trim().split("\n")
  const t = Number(result)

  let ways = 0
  const walk = (start: number, value: number, last: number) => {
    if (start === digits.length) {
      if (value === t) ways++
      return
    }
    let number = 0
    for (let end = start + 1; end <= digits.length; end++) {
      number = 10 * number + Number(digits[end - 1])
      if (start === 0) {
        walk(end, number, number)
      } else {
        walk(end, value + number, number)
        walk(end, value - number, -number)
        walk(end, value - last + last * number, last * number)
      }
      if (number === 0) break
    }
  }
  walk(0, 0, 0)

  return ways
}
