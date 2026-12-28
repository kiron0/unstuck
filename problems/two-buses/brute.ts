function solve(input: string) {
  const [[n], ...quarrels] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let fewest = Infinity
  for (let plan = 0; plan < 2 ** n; plan++) {
    const inOld = (child: number) => (plan >> (child - 1)) & 1
    if (quarrels.some(([a, b]) => inOld(a) === inOld(b))) continue
    let count = 0
    for (let child = 1; child <= n; child++) count += inOld(child)
    fewest = Math.min(fewest, count)
  }
  return fewest === Infinity ? -1 : fewest
}
