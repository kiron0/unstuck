def main():
    song = input().strip()
    n = len(song)

    border = [0] * (n + 1)
    length = 0
    for end in range(2, n + 1):
        letter = song[end - 1]
        while length and song[length] != letter:
            length = border[length]
        if song[length] == letter:
            length += 1
        border[end] = length

    times = [1] * (n + 1)
    for length in range(n, 0, -1):
        times[border[length]] += times[length]

    best = length = border[n]
    while length:
        if length * times[length] > best * times[best]:
            best = length
        length = border[length]

    print(f"{best} {times[best]}" if best else 0)


main()
