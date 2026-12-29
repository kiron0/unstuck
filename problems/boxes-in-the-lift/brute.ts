function solve(input: string) {
  const [n, limit, ...weights] = input.trim().split(/\s+/).map(Number)
  if (n > 9) throw new Error("Too many boxes for this way")
  let [fewest, lightest] = [Infinity, Infinity]
  const load = (box: number, rides: number[]) => {
    if (box === n) {
      const light = Math.min(...rides)
      if (rides.length < fewest || (rides.length === fewest && light < lightest)) [fewest, lightest] = [rides.length, light]
      return
    }
    rides.forEach((ride, i) => {
      if (ride + weights[box] <= limit) load(box + 1, rides.with(i, ride + weights[box]))
    })
    load(box + 1, [...rides, weights[box]])
  }
  load(0, [])
  return `${fewest} ${lightest}`
}
