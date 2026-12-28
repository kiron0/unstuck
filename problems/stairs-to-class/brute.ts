function solve(input: string) {
  const climb = (left: number, last: number): number => {
    if (left === 0) return 1
    let ways = 0
    for (const jump of [1, 2, 3]) {
      if (jump <= left && !(jump === 3 && last === 3)) ways += climb(left - jump, jump)
    }
    return ways
  }
  return climb(Number(input), 0) % 1000000007
}
