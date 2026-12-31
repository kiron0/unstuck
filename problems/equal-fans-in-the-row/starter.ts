function solve(input: string) {
  const row = input.trim()
  const red = [...row].filter((fan) => fan === "R").length

  return 2 * red === row.length ? `${row.length} 1` : "0 0"
}
