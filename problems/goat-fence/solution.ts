function solve(input: string) {
  const [n, ...data] = input.trim().split(/\s+/).map(Number)
  const posts = Array.from({ length: n }, (_, i) => [data[2 * i], data[2 * i + 1]])
  posts.sort((one, other) => one[0] - other[0] || one[1] - other[1])

  const turn = (a: number[], b: number[], c: number[]) =>
    (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const walk = () => {
    const side: number[][] = []
    for (const post of posts) {
      while (side.length > 1 && turn(side[side.length - 2], side[side.length - 1], post) < 0) side.pop()
      side.push(post)
    }
    return side
  }

  const lower = walk()
  posts.reverse()
  const rope = [...lower, ...walk()]

  let area = 0
  rope.forEach((post, i) => {
    const next = rope[(i + 1) % rope.length]
    area += post[0] * next[1] - next[0] * post[1]
  })
  return `${area} ${new Set(rope).size}`
}
