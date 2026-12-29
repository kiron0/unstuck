function solve(input: string) {
  const [n, ...data] = input.trim().split(/\s+/).map(Number)

  const come = data.slice(0, n).map((fun) => fun * (n + 1) - 1)
  const stay = Array<number>(n).fill(0)
  for (let member = n - 1; member > 0; member--) {
    const above = data[n + member - 1] - 1
    come[above] += stay[member]
    stay[above] += Math.max(come[member], stay[member])
  }

  const best = Math.max(come[0], stay[0])
  const fun = Math.ceil(best / (n + 1))
  return `${fun} ${fun * (n + 1) - best}`
}
