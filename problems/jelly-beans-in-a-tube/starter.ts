function solve(input: string) {
  const [size, beans] = input.trim().split("\n")
  const k = Number(size)

  return beans.slice(k) || "-"
}
