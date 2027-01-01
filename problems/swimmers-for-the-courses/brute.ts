function solve(input: string) {
  const [[n, k], ...courses] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 4 || k > 7 || courses.some(([, t]) => t > 200)) throw new Error("Too many plans for this way")
  let best: { top: bigint; bottom: bigint; plan: number[] } | null = null

  function visit(plan: number[], left: number) {
    if (plan.length === n - 1) {
      const full = [...plan, left]
      let top = 0n
      let bottom = 1n
      courses.forEach(([p, t], i) => {
        top = top * BigInt(t + full[i]) + BigInt(p + full[i]) * bottom
        bottom *= BigInt(t + full[i])
      })
      if (!best || top * best.bottom > best.top * bottom) best = { top, bottom, plan: full }
      return
    }
    for (let count = left; count >= 0; count--) visit([...plan, count], left - count)
  }

  visit([], k)
  return best!.plan.join(" ")
}
