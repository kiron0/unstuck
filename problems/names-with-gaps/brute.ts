function solve(input: string) {
  const [pattern, , ...names] = input.trim().split("\n")
  if (pattern.split("*").length > 7) throw new Error("Too many stars for this way")
  const fits = (p: number, name: string, i: number): boolean => {
    if (p === pattern.length) return i === name.length
    if (pattern[p] === "*") {
      for (let end = i; end <= name.length; end++) if (fits(p + 1, name, end)) return true
      return false
    }
    return i < name.length && (pattern[p] === "?" || pattern[p] === name[i]) && fits(p + 1, name, i + 1)
  }
  const places = names.flatMap((name, i) => (fits(0, name, 0) ? [i + 1] : []))
  return places.length ? `${places.length}\n${places.join(" ")}` : 0
}
