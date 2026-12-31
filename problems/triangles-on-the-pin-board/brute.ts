function solve(input: string) {
  const [[n], ...pins] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 150) throw new Error("Too many pins for this way")
  const corner = (a: number[], b: number[], c: number[]) => (b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1])
  const counts = [0, 0, 0]
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      for (let k = 0; k < j; k++) {
        const [a, b, c] = [pins[i], pins[j], pins[k]]
        if ((b[0] - a[0]) * (c[1] - a[1]) === (b[1] - a[1]) * (c[0] - a[0])) continue
        const smallest = Math.min(corner(a, b, c), corner(b, a, c), corner(c, a, b))
        counts[smallest > 0 ? 0 : smallest === 0 ? 1 : 2]++
      }
    }
  }
  return counts.join(" ")
}
