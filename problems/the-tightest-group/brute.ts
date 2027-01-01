function solve(input: string) {
  const [[n], ...friends] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14) throw new Error("Too many people for this way")
  const masks = friends.map(([a, b]) => (1 << (a - 1)) | (1 << (b - 1)))
  let best = [0, 1]
  for (let group = 1; group < 1 << n; group++) {
    const pairs = masks.filter((mask) => (mask & group) === mask).length
    const people = group.toString(2).replaceAll("0", "").length
    if (pairs * best[1] > best[0] * people) best = [pairs, people]
  }
  let shared = best[1]
  while (best[0] % shared !== 0 || best[1] % shared !== 0) shared--
  return `${best[0] / shared} ${best[1] / shared}`
}
