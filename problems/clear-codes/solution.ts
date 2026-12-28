function solve(input: string) {
  const [a, b, d] = input.trim().split(/\s+/).map(Number)
  const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
  const clear = (one: number, other: number) => Math.abs(one - other) >= d

  const ways = [[], digits.map(() => 1)]
  while (ways.length <= 16) {
    const shorter = ways[ways.length - 1]
    ways.push(digits.map((first) => digits.reduce((sum, next) => sum + (clear(first, next) ? shorter[next] : 0), 0)))
  }

  const below = (border: number) => {
    const shape = [...String(border)].map(Number)
    let count = 0
    for (let length = 1; length < shape.length; length++) {
      for (let first = 1; first <= 9; first++) count += ways[length][first]
    }
    let last = 0
    for (let i = 0; i < shape.length; i++) {
      for (let digit = i > 0 ? 0 : 1; digit < shape[i]; digit++) {
        if (i === 0 || clear(last, digit)) count += ways[shape.length - i][digit]
      }
      if (i > 0 && !clear(last, shape[i])) break
      last = shape[i]
    }
    return count
  }

  return below(b + 1) - below(a)
}
