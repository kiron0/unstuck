function solve(input: string) {
  const [size, beans] = input.trim().split("\n")
  const k = Number(size)
  const tube: string[] = []
  const counts: number[] = []

  for (let i = 0; i < beans.length; i++) {
    const bean = beans[i]
    const count = tube[tube.length - 1] === bean ? counts[counts.length - 1] + 1 : 1
    tube.push(bean)
    counts.push(count)
    if (count === k) {
      tube.length -= k
      counts.length -= k
    }
  }

  return tube.join("") || "-"
}
