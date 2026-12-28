function solve(input: string) {
  const [, ...scans] = input.trim().split(/\s+/).map(Number)

  const mix = scans.reduce((all, badge) => all ^ badge, 0)
  const digit = mix & -mix
  const one = scans.reduce((all, badge) => (badge & digit ? all ^ badge : all), 0)
  const other = mix ^ one

  return `${Math.min(one, other)} ${Math.max(one, other)}`
}
