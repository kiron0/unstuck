from collections import Counter


def main():
    input()
    groups = Counter(int(box).bit_length() for box in input().split())
    print(sum(size * (size - 1) // 2 for size in groups.values()))


main()
