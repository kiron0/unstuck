const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)

function solve(input: string) {
  const [n, k, ...clocks] = input.trim().split(/\s+/).map(Number)

  let noisy = 0
  const addClock = (first: number, every: number, sign: number) => {
    for (let i = first; i < k; i++) {
      const step = clocks[i] / gcd(every, clocks[i])
      if (step > n / every) continue
      noisy += sign * Math.floor(n / (every * step))
      addClock(i + 1, every * step, -sign)
    }
  }

  addClock(0, 1, 1)
  return noisy
}
