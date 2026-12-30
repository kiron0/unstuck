function solve(input: string) {
  const [numbers, pulls] = input.trim().split("\n")
  const [a, m] = numbers.split(" ").map(Number)
  const step = a % m

  const power = (base: number, times: number) => {
    let result = 1 % m
    for (let square = base, left = times; left; left >>= 1) {
      if (left & 1) result = (result * square) % m
      square = (square * square) % m
    }
    return result
  }

  let shown = 1 % m
  for (const digit of pulls) shown = (power(shown, 10) * power(step, Number(digit))) % m
  return shown
}
