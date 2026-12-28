function solve(input: string) {
  const [n, , ...wishes] = input.trim().split(/\s+/).map(Number)

  const setting = (wish: number) => 2 * (Math.abs(wish) - 1) + (wish > 0 ? 1 : 0)
  const forces = Array.from({ length: 2 * n }, () => [] as number[])
  for (let i = 0; i < wishes.length; i += 2) {
    const [one, other] = [setting(wishes[i]), setting(wishes[i + 1])]
    forces[one ^ 1].push(other)
    forces[other ^ 1].push(one)
  }

  const state = Array<number>(n).fill(-1)
  const undo = (changed: number[]) => {
    for (const set of changed) state[set >> 1] = -1
    return false
  }
  const works = (first: number) => {
    const changed = [first]
    state[first >> 1] = first & 1
    for (const set of changed) {
      for (const next of forces[set]) {
        if (state[next >> 1] === 1 - (next & 1)) return undo(changed)
        if (state[next >> 1] >= 0) continue
        state[next >> 1] = next & 1
        changed.push(next)
      }
    }
    return true
  }

  for (let lamp = 0; lamp < n; lamp++) {
    if (state[lamp] < 0 && !works(2 * lamp) && !works(2 * lamp + 1)) return "-1"
  }

  return state.join("")
}
