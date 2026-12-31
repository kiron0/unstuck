function solve(input: string) {
  const [, ...lines] = input.trim().split("\n")
  const boats = lines.map((line) => {
    const [distance, speed] = line.split(" ").map(Number)
    return { distance, speed }
  })
  boats.sort((a, b) => a.distance - b.distance)

  let leader = { distance: 0, speed: 1 }
  let groups = 0
  let size = 0
  let largest = 0
  for (const { distance, speed } of boats) {
    if (distance * leader.speed > leader.distance * speed) {
      leader = { distance, speed }
      groups++
      size = 0
    }
    size++
    largest = Math.max(largest, size)
  }

  return `${groups} ${largest}`
}
