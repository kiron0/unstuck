function solve(input: string) {
  const [first, digits] = input.trim().split("\n")
  if (digits.length > 14) throw new Error("Too many digits for this way")
  let lists = 0
  for (let cuts = 0; cuts < 1 << (digits.length - 1); cuts++) {
    const pages = digits
      .split("")
      .map((digit, i) => ((cuts >> i) & 1 ? `${digit} ` : digit))
      .join("")
      .trim()
      .split(" ")
    if (pages.every((page) => page[0] !== "0" && Number(page) <= Number(first))) lists++
  }
  return lists
}
