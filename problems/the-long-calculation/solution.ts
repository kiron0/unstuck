const WHEELS = 1000003

function solve(input: string) {
  const waiting: number[][] = []
  let total = 0
  let part = 1

  for (const item of input.trim().match(/\d+|\D/g)!) {
    if (item === "+" || item === "-") {
      total = (total + part) % WHEELS
      part = item === "+" ? 1 : -1
    } else if (item === "(") {
      waiting.push([total, part])
      ;[total, part] = [0, 1]
    } else if (item === ")") {
      const value = total + part
      ;[total, part] = waiting.pop()!
      part = (part * value) % WHEELS
    } else if (item !== "*") {
      part = (part * Number(item)) % WHEELS
    }
  }

  return (((total + part) % WHEELS) + WHEELS) % WHEELS
}
