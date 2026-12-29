const ALL = 511

function solve(input: string) {
  const square = [...input.replace(/\s/g, "")]

  const rows = Array<number>(9).fill(0)
  const cols = Array<number>(9).fill(0)
  const boxes = Array<number>(9).fill(0)
  const flip = (row: number, col: number, digit: number) => {
    rows[row] ^= digit
    cols[col] ^= digit
    boxes[3 * Math.floor(row / 3) + Math.floor(col / 3)] ^= digit
  }

  const empty: number[][] = []
  for (let place = 0; place < 81; place++) {
    const [row, col] = [Math.floor(place / 9), place % 9]
    const box = 3 * Math.floor(row / 3) + Math.floor(col / 3)
    if (square[place] === ".") {
      empty.push([row, col, box])
      continue
    }
    const digit = 1 << (Number(square[place]) - 1)
    if ((rows[row] | cols[col] | boxes[box]) & digit) return 0
    flip(row, col, digit)
  }

  let ways = 0
  const fill = (start: number) => {
    if (start === empty.length) {
      ways++
      return
    }
    let fewest = 10
    let tightest = start
    let digits = 0
    for (let i = start; i < empty.length && fewest > 1; i++) {
      const [row, col, box] = empty[i]
      const allowed = ALL & ~(rows[row] | cols[col] | boxes[box])
      const amount = bits(allowed)
      if (amount < fewest) [fewest, tightest, digits] = [amount, i, allowed]
    }

    const [row, col] = empty[tightest]
    ;[empty[start], empty[tightest]] = [empty[tightest], empty[start]]
    for (; digits && ways <= 1000; digits &= digits - 1) {
      const digit = digits & -digits
      flip(row, col, digit)
      fill(start + 1)
      flip(row, col, digit)
    }
    ;[empty[start], empty[tightest]] = [empty[tightest], empty[start]]
  }
  fill(0)

  return ways > 1000 ? "many" : ways
}

function bits(value: number) {
  let amount = 0
  for (; value; value &= value - 1) amount++
  return amount
}
