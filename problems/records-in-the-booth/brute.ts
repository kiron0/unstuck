function solve(input: string) {
  const [n, k, ...wishes] = input.trim().split(/\s+/).map(Number)
  if (n * Math.min(n, k) > 4000000) throw new Error("Too many records for this way")
  let booth: { record: number; count: number; time: number }[] = []
  return wishes
    .map((record, time) => {
      const here = booth.find((item) => item.record === record)
      if (here) {
        here.count++
        here.time = time
        return 0
      }
      let leaving = 0
      if (booth.length === k) {
        const least = Math.min(...booth.map((item) => item.count))
        const group = booth.filter((item) => item.count === least)
        const oldest = Math.min(...group.map((item) => item.time))
        leaving = group.find((item) => item.time === oldest)!.record
        booth = booth.filter((item) => item.record !== leaving)
      }
      booth.push({ record, count: 1, time })
      return leaving
    })
    .join(" ")
}
