def main():
    strip = "<|" + "|".join(input().strip()) + "|>"
    lengths = [0] * len(strip)
    middle = end = 0
    for i in range(1, len(strip) - 1):
        length = 0
        if i < end:
            length = min(end - i, lengths[2 * middle - i])
        while strip[i - length - 1] == strip[i + length + 1]:
            length += 1
        lengths[i] = length
        if i + length > end:
            middle = i
            end = i + length
    longest = max(lengths)
    first = (lengths.index(longest) - longest + 1) // 2
    print(first, longest, sum((length + 1) // 2 for length in lengths))


main()
