function solve(input: string) {
  const [[n, start], rooms] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 9) throw new Error("Too many games for this way")
  const next = Array.from({ length: n }, () => 0)
  rooms.forEach((above, i) => {
    next[above - 1] |= 1 << (i + 1)
    next[i + 1] |= 1 << (above - 1)
  })
  const known = new Map<string, number>()

  function second(one: number, two: number, turn: number): number {
    const name = `${one} ${two} ${turn}`
    const old = known.get(name)
    if (old !== undefined) return old
    const moves = (own: number) => next.map((_, i) => i).filter((i) => !(((one | two) >> i) & 1) && next[i] & own)
    const own = moves(turn === 1 ? one : two)
    let result = [...two.toString(2)].filter((digit) => digit === "1").length
    if (own.length > 0) {
      const results = own.map((i) => (turn === 1 ? second(one | (1 << i), two, 2) : second(one, two | (1 << i), 1)))
      result = turn === 1 ? Math.min(...results) : Math.max(...results)
    } else if (moves(turn === 1 ? two : one).length > 0) {
      result = second(one, two, 3 - turn)
    }
    known.set(name, result)
    return result
  }

  let best = 0
  let most = 0
  for (let room = 1; room <= n; room++) {
    if (room === start) continue
    const count = second(1 << (start - 1), 1 << (room - 1), 1)
    if (count > most) {
      best = room
      most = count
    }
  }
  return `${best} ${most}`
}
