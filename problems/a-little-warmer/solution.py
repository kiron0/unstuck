import sys


def main():
    _, k, *springs = map(int, sys.stdin.buffer.read().split())
    size = 1 << max(springs).bit_length()
    tree = [0] * (2 * size)
    for degrees in springs:
        low = max(0, degrees - k) + size
        high = degrees + size
        baths = 0
        while low < high:
            if low & 1:
                if tree[low] > baths:
                    baths = tree[low]
                low += 1
            if high & 1:
                high -= 1
                if tree[high] > baths:
                    baths = tree[high]
            low >>= 1
            high >>= 1
        baths += 1
        at = degrees + size
        while at and tree[at] < baths:
            tree[at] = baths
            at >>= 1
    print(tree[1])


main()
