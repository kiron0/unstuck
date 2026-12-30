const prime = 1000000007

function solve(input: string) {
  const [size, book] = input.trim().split("\n")
  const [n, k] = size.split(" ").map(Number)
  const out = n / 2 - book.split("o").length + 1
  if (n % 2 || out < 0) return 0

  const rest = n - k
  const products = [1]
  for (let i = 1; i <= rest; i++) products.push(times(products[i - 1], i))
  const choose = (count: number) => {
    if (count < 0 || count > rest) return 0
    return times(products[rest], inverse(times(products[count], products[rest - count])))
  }

  const wrong = choose(out - 1)
  return (choose(out) - wrong + prime) % prime
}

function times(one: number, other: number) {
  const high = Math.floor(other / 65536)
  const low = other % 65536
  return (((one * high) % prime) * 65536 + one * low) % prime
}

function inverse(value: number) {
  let result = 1
  for (let power = prime - 2; power; power = Math.floor(power / 2)) {
    if (power % 2) result = times(result, value)
    value = times(value, value)
  }
  return result
}
