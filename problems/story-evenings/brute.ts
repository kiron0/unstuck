function solve(input: string) {
  const [n, k, ...chapters] = input.trim().split(/\s+/).map(Number)
  if (n > 14) throw new Error("Too many chapters for this way")
  let [best, fewest] = [Infinity, 0]
  for (let breaks = 0; breaks < 1 << (n - 1); breaks++) {
    const parts = [0]
    chapters.forEach((chapter, i) => {
      if (i && breaks & (1 << (i - 1))) parts.push(0)
      parts[parts.length - 1] += chapter
    })
    const longest = Math.max(...parts)
    if (parts.length > k) continue
    if (longest < best || (longest === best && parts.length < fewest)) [best, fewest] = [longest, parts.length]
  }
  return `${best} ${fewest}`
}
