function solve(input: string) {
  const [[n], gain, need] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  for (let start = 0; start < n; start++) {
    let charge = 0
    for (let leg = 0; leg < n && charge >= 0; leg++) charge += gain[(start + leg) % n] - need[(start + leg) % n]
    if (charge >= 0) return start + 1
  }
  return -1
}
