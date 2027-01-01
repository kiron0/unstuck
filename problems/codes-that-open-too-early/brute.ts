function solve(input: string) {
  const [, ...codes] = input.trim().split("\n")
  if (codes.length > 2000) throw new Error("Too many codes for this way")
  return String(codes.filter((code) => codes.some((other) => other !== code && code.startsWith(other))).length)
}
