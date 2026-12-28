function solve(input: string) {
  const row = input.trim()
  for (let length = row.length; length > 0; length--) {
    for (let start = 0; start + length <= row.length; start++) {
      const stretch = [...row.slice(start, start + length)]
      const differences = stretch.filter((tile, i) => tile !== stretch[length - 1 - i]).length
      if (differences <= 2) return `${length} ${start + 1}`
    }
  }
}
