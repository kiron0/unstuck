function solve(input: string) {
  const [n, ...heights] = input.trim().split(/\s+/).map(Number)

  let left = 0
  let right = n - 1
  let leftWall = 0
  let rightWall = 0
  let total = 0
  let deepest = 0
  while (left <= right) {
    leftWall = Math.max(leftWall, heights[left])
    rightWall = Math.max(rightWall, heights[right])
    const depth = leftWall < rightWall ? leftWall - heights[left++] : rightWall - heights[right--]
    total += depth
    deepest = Math.max(deepest, depth)
  }

  return `${total} ${deepest}`
}
