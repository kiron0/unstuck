type Cable = number[]

const side = ([x1, y1, x2, y2]: Cable, x: number, y: number) => Math.sign((x2 - x1) * (y - y1) - (y2 - y1) * (x - x1))

const reaches = (p: Cable, q: Cable) => side(p, q[0], q[1]) * side(p, q[2], q[3]) <= 0

const overlap = (p: Cable, q: Cable, axis: number) =>
  Math.max(Math.min(p[axis], p[axis + 2]), Math.min(q[axis], q[axis + 2])) <= Math.min(Math.max(p[axis], p[axis + 2]), Math.max(q[axis], q[axis + 2]))

function solve(input: string) {
  const [[n], ...cables] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let pairs = 0
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      const [p, q] = [cables[i], cables[j]]
      if (overlap(p, q, 0) && overlap(p, q, 1) && reaches(p, q) && reaches(q, p)) pairs++
    }
  }

  return pairs
}
