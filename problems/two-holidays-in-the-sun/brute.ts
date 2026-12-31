function solve(input: string) {
  const [[n, a, b], days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many days for this way")
  const sun = (start: number, length: number) => days.slice(start, start + length).reduce((x, y) => x + y, 0)
  const second = Array.from({ length: n - b + 1 }, (_, start) => sun(start, b))
  let most = 0
  for (let i = 0; i + a <= n; i++) {
    const first = sun(i, a)
    for (let j = 0; j + b <= n; j++) {
      if (i + a <= j || j + b <= i) most = Math.max(most, first + second[j])
    }
  }
  return String(most)
}
