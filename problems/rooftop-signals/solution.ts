function solve(input: string) {
  const [n, ...heights] = input.trim().split(/\s+/).map(Number)

  const roofs: number[] = []
  let links = 0
  for (const height of heights) {
    while (roofs.length && roofs.at(-1)! < height) {
      roofs.pop()
      links++
    }
    if (roofs.length) links++
    if (roofs.at(-1) !== height) roofs.push(height)
  }

  return links
}
