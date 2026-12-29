function solve(input: string) {
  const song = input.trim()
  const n = song.length

  const border = new Int32Array(n + 1)
  for (let end = 2, length = 0; end <= n; end++) {
    while (length && song[length] !== song[end - 1]) length = border[length]
    if (song[length] === song[end - 1]) length++
    border[end] = length
  }

  const times = new Int32Array(n + 1).fill(1)
  for (let length = n; length > 0; length--) {
    times[border[length]] += times[length]
  }

  let best = border[n]
  for (let length = best; length > 0; length = border[length]) {
    if (length * times[length] > best * times[best]) best = length
  }

  return best ? `${best} ${times[best]}` : 0
}
