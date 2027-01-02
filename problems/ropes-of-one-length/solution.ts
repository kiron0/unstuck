function solve(input: string) {
  const [[a, b, k], ...places] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const trees = places.slice(0, a)
  const poles = places.slice(a)
  const distance = trees.map(([x, y]) => poles.map(([u, v]) => (x - u) ** 2 + (y - v) ** 2))

  function enough(limit: number) {
    const treeAt = new Array<number>(b).fill(-1)
    let asked = new Array<boolean>(b).fill(false)

    function findPole(tree: number): boolean {
      for (let pole = 0; pole < b; pole++) {
        if (asked[pole] || distance[tree][pole] > limit) continue
        asked[pole] = true
        if (treeAt[pole] === -1 || findPole(treeAt[pole])) {
          treeAt[pole] = tree
          return true
        }
      }
      return false
    }

    let ropes = 0
    for (let tree = 0; tree < a; tree++) {
      asked = new Array<boolean>(b).fill(false)
      if (findPole(tree)) ropes++
    }
    return ropes >= k
  }

  const limits = [...new Set(distance.flat())].sort((x, y) => x - y)
  let low = 0
  let high = limits.length - 1
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (enough(limits[middle])) high = middle
    else low = middle + 1
  }
  return limits[low]
}
