function solve(input: string) {
  const open = [{ times: 1, count: Array<number>(26).fill(0) }]
  let times = 0
  for (const sign of input.trim()) {
    if (sign >= "a") open[open.length - 1].count[sign.charCodeAt(0) - 97]++
    else if (sign >= "0") times = 10 * times + Number(sign)
    else if (sign === "(") {
      open.push({ times, count: Array<number>(26).fill(0) })
      times = 0
    } else {
      const group = open.pop()!
      const outer = open[open.length - 1]
      group.count.forEach((count, letter) => (outer.count[letter] += count * group.times))
    }
  }

  const { count } = open[0]
  const most = Math.max(...count)
  return `${String.fromCharCode(97 + count.indexOf(most))} ${most}`
}
