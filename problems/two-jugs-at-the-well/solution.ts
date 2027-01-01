function play(from: number, to: number, goal: number) {
  let first = from
  let second = 0
  let steps = 1
  while (first !== goal && second !== goal) {
    const moved = Math.min(first, to - second)
    first -= moved
    second += moved
    steps++
    if (first === goal || second === goal) break

    if (first === 0 && second === to) return Infinity
    if (first === 0) first = from
    else second = 0
    steps++
  }
  return steps
}

function solve(input: string) {
  const [a, b, c] = input.trim().split(" ").map(Number)
  const steps = Math.min(play(a, b, c), play(b, a, c))
  return String(steps === Infinity ? -1 : steps)
}
