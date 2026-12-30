def main():
    song = input().strip()
    both = song + "|" + song[::-1]
    starts = [0] * len(both)
    length = 0
    for i in range(1, len(both)):
        while length and both[length] != both[i]:
            length = starts[length - 1]
        if both[length] == both[i]:
            length += 1
        starts[i] = length
    print(song[length:][::-1] + song)


main()
