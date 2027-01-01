function solve(input: string) {
  const [[n], gifts, ...lanes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 10) throw new Error("Too many squares for this way")
  const seen = new Set<number>()
  const list: number[] = []
  const visit = (square: number, got: number) => {
    const state = (got | (1 << (square - 1))) * 16 + square
    if (seen.has(state)) return
    seen.add(state)
    list.push(state)
  }
  for (let square = 1; square <= n; square++) visit(square, 0)
  let most = 0
  for (const state of list) {
    const got = Math.floor(state / 16)
    most = Math.max(most, gifts.reduce((sum, gift, i) => sum + ((got >> i) & 1 ? gift : 0), 0))
    for (const [a, b] of lanes) if (a === state % 16) visit(b, got)
  }
  return String(most)
}
