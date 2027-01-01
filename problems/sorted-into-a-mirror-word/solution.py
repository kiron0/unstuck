def main():
    row = input().strip()
    first = {0: 0}
    masks = [1 << letter for letter in range(20)]
    bits = 0
    longest = 1

    for place, letter in enumerate(row, 1):
        bits ^= 1 << (ord(letter) - 97)
        start = first.setdefault(bits, place)
        if place - start > longest:
            longest = place - start
        for mask in masks:
            other = bits ^ mask
            if other in first and place - first[other] > longest:
                longest = place - first[other]

    print(longest)


main()
