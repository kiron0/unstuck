function solve(input: string) {
  const [n, ...blocks] = input.trim().split(/\s+/).map(Number)
  blocks.sort((one, other) => one - other)

  const joined: number[] = []
  let small = 0
  let next = 0
  const take = () => (small < n && !(joined[next] < blocks[small]) ? blocks[small++] : joined[next++])

  let minutes = 0
  for (let cut = 1; cut < n; cut++) {
    const piece = take() + take()
    joined.push(piece)
    minutes += piece
  }

  return minutes
}
