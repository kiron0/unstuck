function solve(input: string) {
  const [[n], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const near: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of paths) {
    near[a].push(b)
    near[b].push(a)
  }

  const colours = new Array<number>(n + 1).fill(0)
  for (let hut = 1; hut <= n; hut++) {
    const taken = near[hut].map((other) => colours[other])
    let colour = 1
    while (taken.includes(colour)) colour++
    colours[hut] = colour
  }

  return colours.slice(1).join(" ")
}
