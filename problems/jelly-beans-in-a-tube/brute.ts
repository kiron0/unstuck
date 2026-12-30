function solve(input: string) {
  const [size, beans] = input.trim().split("\n")
  const k = Number(size)
  if (beans.length > 2000) throw new Error("Too many beans for this way")
  let left = beans
  for (let start = 0; start + k <= left.length; ) {
    if ([...left.slice(start, start + k)].every((bean) => bean === left[start])) {
      left = left.slice(0, start) + left.slice(start + k)
      start = 0
    } else start++
  }
  return left || "-"
}
