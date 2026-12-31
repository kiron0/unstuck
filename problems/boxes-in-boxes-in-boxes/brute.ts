function solve(input: string) {
  const [, ...orders] = input.trim().split("\n").map(Number)
  if (orders.some((cookies) => cookies > 1e12)) throw new Error("Too many cookies for this way")
  return orders.map((cookies) => {
    const steps: number[] = []
    let left = cookies
    for (let size = 2; size * size <= left; size++) {
      while (left % size === 0) {
        steps.push(size)
        left /= size
      }
    }
    if (left > 1) steps.push(left)
    return steps.join(" ")
  }).join("\n")
}
