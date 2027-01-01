const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))
const common = (a: number, b: number) => (a / gcd(a, b)) * b

function solve(input: string) {
  const [n, a, b, c] = input.trim().split(" ").map(Number)
  const all = common(common(a, b), c)

  function count(m: number) {
    const single = Math.floor(m / a) + Math.floor(m / b) + Math.floor(m / c)
    const pairs = Math.floor(m / common(a, b)) + Math.floor(m / common(a, c)) + Math.floor(m / common(b, c))
    return single - pairs + Math.floor(m / all)
  }

  let low = 1
  let high = n * Math.min(a, b, c)
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (count(middle) >= n) high = middle
    else low = middle + 1
  }
  return low
}
