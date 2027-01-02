function solve(input: string) {
  const [, piles] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  function wins(n: number) {
    if (n % 2 === 1) return false
    return (n & (n - 1)) !== 0 || Math.log2(n) % 2 === 0
  }

  return piles.map((n) => (wins(n) ? "first" : "second")).join("\n")
}
