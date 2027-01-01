function solve(input: string) {
  const [[n, k, first], behind] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const next = [0, ...behind]
  const starts: number[] = []
  let ring = first
  let left = n

  for (let room = 0; room < k; room++) {
    const size = Math.ceil(left / (k - room))
    starts.push(ring)
    for (let i = 1; i < size; i++) ring = next[ring]
    const following = next[ring]
    next[ring] = 0
    ring = following
    left -= size
  }

  return `${starts.join(" ")}\n${next.slice(1).join(" ")}`
}
