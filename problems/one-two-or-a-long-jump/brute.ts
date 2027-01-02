function solve(input: string) {
  const [, ...games] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (games.reduce((sum, [stones]) => sum + stones, 0) > 200000) throw new Error("Too many stones for this way")
  return games
    .map(([stones, k]) => {
      const moves = [0]
      for (let left = 1; left <= stones; left++) moves.push([1, 2, k].find((jump) => jump <= left && moves[left - jump] === 0) ?? 0)
      return moves[stones]
    })
    .join("\n")
}
