function solve(input: string) {
  const [n, start, ...cards] = input.trim().split(/\s+/).map(Number)
  cards.unshift(0)

  const tree = Array.from({ length: n + 1 }, (_, i) => i & -i)
  const top = 2 ** Math.floor(Math.log2(n))
  const takeOut = (place: number) => {
    let at = 0
    let need = place + 1
    for (let step = top; step > 0; step >>= 1) {
      if (at + step > n || tree[at + step] >= need) continue
      at += step
      need -= tree[at]
    }
    for (let i = at + 1; i <= n; i += i & -i) tree[i]--
    return at + 1
  }

  const order: number[] = []
  let place = start - 1
  let left = n
  while (left > 0) {
    const child = takeOut(place)
    order.push(child)
    place = (place + cards[child] - 1) % --left
  }

  return order.join(" ")
}
