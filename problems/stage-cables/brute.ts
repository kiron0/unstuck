function solve(input: string) {
  const cables = input.trim().split("\n").slice(1).map((line) => line.split(" ").map(BigInt))
  const inside = (top: bigint, bottom: bigint) => (bottom > 0n ? top >= 0n && top <= bottom : top <= 0n && top >= bottom)
  const touch = (p: bigint[], q: bigint[]) => {
    const [ax, ay, bx, by] = [p[2] - p[0], p[3] - p[1], q[2] - q[0], q[3] - q[1]]
    const [dx, dy] = [q[0] - p[0], q[1] - p[1]]
    const bottom = ax * by - ay * bx
    if (bottom !== 0n) return inside(dx * by - dy * bx, bottom) && inside(dx * ay - dy * ax, bottom)
    if (dx * ay !== dy * ax) return false
    const length = ax * ax + ay * ay
    const ends = [dx * ax + dy * ay, (dx + bx) * ax + (dy + by) * ay]
    return !(ends.every((end) => end < 0n) || ends.every((end) => end > length))
  }
  return cables.reduce((sum, p, i) => sum + cables.slice(0, i).filter((q) => touch(p, q)).length, 0)
}
