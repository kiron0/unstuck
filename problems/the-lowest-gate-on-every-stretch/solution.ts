function solve(input: string) {
  const [, ...gates] = input.trim().split(/\s+/).map(Number)
  const groups: { height: number; width: number }[] = []
  let ending = 0
  let total = 0

  for (const height of gates) {
    let width = 1
    while (groups.length && groups[groups.length - 1].height >= height) {
      const group = groups.pop()!
      ending -= group.height * group.width
      width += group.width
    }
    groups.push({ height, width })
    ending += height * width
    total += ending
  }

  return total
}
