function solve(input: string) {
  const [, ...logs] = input.trim().split("\n")

  return logs.map((log) => (log.split("+").length === log.split("-").length ? "yes" : "no")).join("\n")
}
