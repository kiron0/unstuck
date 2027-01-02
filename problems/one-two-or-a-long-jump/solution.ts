function solve(input: string) {
  const [, ...games] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  function winningMove(stones: number, k: number) {
    const rest = k % 3 === 0 ? stones % (k + 1) : stones
    if (k % 3 === 0 && rest === k) return k
    return rest % 3
  }

  return games.map(([stones, k]) => winningMove(stones, k)).join("\n")
}
