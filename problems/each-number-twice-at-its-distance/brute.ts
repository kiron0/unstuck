function solve(input: string) {
  const [[n], numbers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 7) throw new Error("Too many numbers for this way")
  const row = new Array<number>(2 * n).fill(0)
  let best: number[] = []
  const larger = (a: number[], b: number[]) => {
    const i = a.findIndex((value, at) => value !== b[at])
    return i >= 0 && a[i] > b[i]
  }
  const place = (i: number) => {
    if (i === n) {
      if (best.length === 0 || larger(row, best)) best = [...row]
      return
    }
    for (let at = 0; at + numbers[i] < 2 * n; at++) {
      if (row[at] || row[at + numbers[i]]) continue
      row[at] = row[at + numbers[i]] = numbers[i]
      place(i + 1)
      row[at] = row[at + numbers[i]] = 0
    }
  }
  place(0)
  return best.length > 0 ? best.join(" ") : "-1"
}
